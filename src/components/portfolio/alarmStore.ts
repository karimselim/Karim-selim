import { useSyncExternalStore } from "react";
import { notifyAlarm, primeAlarmAudio, startAlarmSound, stopAlarmSound } from "./alarmSound";

// Alarms live outside the Clock app, in this module, so they keep counting while Karim is on the
// home screen or inside another app, and they ring over whatever is on screen.
export interface Alarm {
  id: number;
  h: number; // 0-23
  m: number; // 0-59
  on: boolean;
  label: string;
  repeat: boolean; // "Every Day" when true, "Never" when false
  sound: string; // id from alarmSound.ts
  snooze: boolean; // the Snooze switch
  snoozeMin: number; // Snooze Duration
  snoozeUntil: number | null; // epoch ms while a snooze is running
  lastFired: string; // the occurrence that already rang, so one minute never rings twice
}

export type AlarmDraft = Pick<Alarm, "h" | "m" | "label" | "repeat" | "sound" | "snooze" | "snoozeMin">;

interface AlarmState {
  alarms: Alarm[];
  ringingId: number | null;
}

const KEY = "phone-alarms";
// If the tab was asleep or closed when the alarm was due, ring late, but never hours late.
const GRACE = 5 * 60 * 1000;

const seed = (): Alarm[] => [{ id: 1, h: 9, m: 0, on: false, label: "Alarm", repeat: false, sound: "tease", snooze: true, snoozeMin: 9, snoozeUntil: null, lastFired: "" }];

const load = (): Alarm[] => {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seed();
    const list: unknown = JSON.parse(raw);
    if (!Array.isArray(list)) return seed();
    const base = seed()[0];
    return list.map((a: Partial<Alarm>) => ({ ...base, ...a }));
  } catch {
    return seed();
  }
};

let state: AlarmState = { alarms: typeof window === "undefined" ? seed() : load(), ringingId: null };
const subs = new Set<() => void>();
const emit = () => {
  for (const f of subs) f();
};

export const subscribeAlarms = (f: () => void) => {
  subs.add(f);
  return () => {
    subs.delete(f);
  };
};
export const getAlarmState = () => state;
export const useAlarmState = () => useSyncExternalStore(subscribeAlarms, getAlarmState, getAlarmState);

const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(state.alarms));
  } catch {
    /* private mode: alarms still work for this visit */
  }
};
const setAlarms = (alarms: Alarm[]) => {
  state = { ...state, alarms };
  save();
  emit();
};
const patch = (id: number, p: Partial<Alarm>) => setAlarms(state.alarms.map((a) => (a.id === id ? { ...a, ...p } : a)));

// The moment an alarm is due today, as an epoch timestamp.
const dueOf = (a: Alarm, now: number) => {
  const d = new Date(now);
  d.setHours(a.h, a.m, 0, 0);
  return d.getTime();
};

export const split12 = (h: number, m: number) => ({
  t: `${h % 12 === 0 ? 12 : h % 12}:${String(m).padStart(2, "0")}`,
  p: h < 12 ? "AM" : "PM"
});

// A time that already passed today should wait for tomorrow instead of ringing the moment it is set.
const pendingStamp = (a: Alarm, now: number) => (dueOf(a, now) <= now ? String(dueOf(a, now)) : "");

export const addAlarm = (d: AlarmDraft) => {
  const now = Date.now();
  const a: Alarm = { ...d, id: now, on: true, snoozeUntil: null, lastFired: "" };
  a.lastFired = pendingStamp(a, now);
  setAlarms([...state.alarms, a]);
  return a.id;
};

export const updateAlarm = (id: number, d: AlarmDraft) => {
  const cur = state.alarms.find((a) => a.id === id);
  if (!cur) return;
  const next: Alarm = { ...cur, ...d, snoozeUntil: null, lastFired: "" };
  next.lastFired = pendingStamp(next, Date.now());
  patch(id, next);
};

export const toggleAlarm = (id: number) => {
  const a = state.alarms.find((x) => x.id === id);
  if (!a) return;
  const on = !a.on;
  patch(id, { on, snoozeUntil: null, lastFired: on ? pendingStamp(a, Date.now()) : a.lastFired });
};

export const removeAlarm = (id: number) => setAlarms(state.alarms.filter((a) => a.id !== id));

const ring = (a: Alarm) => {
  const stamp = a.snoozeUntil !== null ? String(a.snoozeUntil) : String(dueOf(a, Date.now()));
  state = { alarms: state.alarms.map((x) => (x.id === a.id ? { ...x, snoozeUntil: null, lastFired: stamp } : x)), ringingId: a.id };
  save();
  emit();
  startAlarmSound(a.sound);
  notifyAlarm("Alarm", `${split12(a.h, a.m).t} ${split12(a.h, a.m).p}${a.label ? ` - ${a.label}` : ""}`, a.id);
  try {
    navigator.vibrate?.([400, 200, 400, 200, 400]);
  } catch {
    /* iOS has no vibration API */
  }
};

// Snooze never moves the alarm's set time: it only sets a second, separate target.
export const snoozeRinging = () => {
  const a = state.alarms.find((x) => x.id === state.ringingId);
  if (a) patch(a.id, { snoozeUntil: Date.now() + a.snoozeMin * 60000 });
  state = { ...state, ringingId: null };
  stopAlarmSound();
  emit();
};

export const stopRinging = () => {
  const a = state.alarms.find((x) => x.id === state.ringingId);
  // a repeating alarm stays on for its next day, a one-time alarm switches itself off like iOS
  if (a) patch(a.id, { on: a.repeat ? a.on : false, snoozeUntil: null });
  state = { ...state, ringingId: null };
  stopAlarmSound();
  emit();
};

const tick = () => {
  if (state.ringingId !== null) return;
  const now = Date.now();
  for (const a of state.alarms) {
    if (!a.on) continue;
    if (a.snoozeUntil !== null) {
      if (now < a.snoozeUntil) continue;
      if (now - a.snoozeUntil <= GRACE) {
        ring(a);
        return;
      }
      // the snooze ran out while the tab was closed: drop it and go back to the daily time
      patch(a.id, { snoozeUntil: null, lastFired: String(dueOf(a, now)) });
      continue;
    }
    const due = dueOf(a, now);
    if (now >= due && now - due <= GRACE && a.lastFired !== String(due)) {
      ring(a);
      return;
    }
  }
};

let started = false;
export const startAlarmEngine = () => {
  if (started || typeof window === "undefined") return () => {};
  started = true;
  // unlock audio on the first tap anywhere, so the ringtone is allowed to start later on its own
  const unlock = () => primeAlarmAudio();
  window.addEventListener("pointerdown", unlock, { capture: true, passive: true });
  window.addEventListener("keydown", unlock);
  const timer = window.setInterval(tick, 1000);
  const onShow = () => tick();
  document.addEventListener("visibilitychange", onShow);
  window.addEventListener("focus", onShow);
  tick();
  return () => {
    started = false;
    window.clearInterval(timer);
    window.removeEventListener("pointerdown", unlock, { capture: true });
    window.removeEventListener("keydown", unlock);
    document.removeEventListener("visibilitychange", onShow);
    window.removeEventListener("focus", onShow);
    stopAlarmSound();
  };
};
