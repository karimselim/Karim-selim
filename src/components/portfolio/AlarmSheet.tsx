import { useEffect, useRef, useState } from "react";
import { alarmPal, bandStyle, cardStyle, circleBtn, colStyle, itemStyle, popupRow, popupStyle, rowStyle, sepStyle, sheetStyle, valueStyle, wheelWrapStyle } from "./alarmStyle";
import { addAlarm, removeAlarm, updateAlarm, type Alarm, type AlarmDraft } from "./alarmStore";
import { SOUNDS, askNotifyPermission, previewSound, soundName } from "./alarmSound";

const ITEM = 36;
const HOURS = Array.from({ length: 12 }, (_, i) => String(i + 1));
const MINUTES = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, "0"));
const MERIDIEM = ["AM", "PM"];
const SNOOZE_MIN = [1, 5, 9, 10, 15];

const X = () => (
  <svg width="17" height="17" viewBox="0 0 17 17" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round"><path d="M3 3l11 11M14 3 3 14" /></svg>
);
const Check = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 10.5 8 15l8.5-10" /></svg>
);
const Chevron = () => (
  <svg width="8" height="13" viewBox="0 0 8 13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.45 }}><path d="M1.5 1.5 6.5 6.5l-5 5" /></svg>
);

// One iOS-style wheel column: snaps to a row, arrow keys move it, tapping a row jumps to it.
const Wheel = ({ label, items, index, onChange, width, color }: { label: string; items: string[]; index: number; onChange: (i: number) => void; width: number; color: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const lock = useRef(0); // ignore the scroll events our own scroll causes
  const clamp = (i: number) => Math.max(0, Math.min(items.length - 1, i));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // instant, not smooth: a smooth scroll fires scroll events at in-between offsets, which would
    // fight the value coming back from the wheel itself
    if (Math.round(el.scrollTop / ITEM) !== index) {
      lock.current = Date.now();
      el.scrollTop = index * ITEM;
    }
  }, [index]);

  return (
    <div
      ref={ref}
      role="listbox"
      aria-label={label}
      tabIndex={0}
      style={colStyle(width)}
      onScroll={(e) => {
        if (Date.now() - lock.current < 200) return;
        const i = clamp(Math.round(e.currentTarget.scrollTop / ITEM));
        if (i !== index) onChange(i);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowDown") { e.preventDefault(); onChange(clamp(index + 1)); }
        if (e.key === "ArrowUp") { e.preventDefault(); onChange(clamp(index - 1)); }
      }}
    >
      <div style={{ height: (200 - ITEM) / 2 }} />
      {items.map((it, i) => (
        <div key={it} role="option" aria-selected={i === index} onClick={() => onChange(i)} style={itemStyle(color)}>{it}</div>
      ))}
      <div style={{ height: (200 - ITEM) / 2 }} />
    </div>
  );
};

export default function AlarmSheet({ alarm, onClose }: { alarm?: Alarm; onClose: () => void }) {
  const dark = useStore((st) => st.dark);
  const C = alarmPal(dark);
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(alarm ? (alarm.h % 12 === 0 ? 11 : (alarm.h % 12) - 1) : 7);
  const [mi, setMi] = useState(alarm ? alarm.m : 30);
  const [pm, setPm] = useState(alarm ? alarm.h >= 12 : false);
  const [label, setLabel] = useState(alarm?.label ?? "Alarm");
  const [repeat, setRepeat] = useState(alarm?.repeat ?? false);
  const [sound, setSound] = useState(alarm?.sound ?? "tease");
  const [snooze, setSnooze] = useState(alarm?.snooze ?? true);
  const [snoozeMin, setSnoozeMin] = useState(alarm?.snoozeMin ?? 9);
  const [pick, setPick] = useState<"" | "repeat" | "sound" | "snooze">("");
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const r = requestAnimationFrame(() => setOpen(true));
    return () => cancelAnimationFrame(r);
  }, []);

  const close = () => {
    setOpen(false);
    window.setTimeout(onClose, 280);
  };

  const save = () => {
    const draft: AlarmDraft = { h: (hi + 1) % 12 + (pm ? 12 : 0), m: mi, label: label.trim() || "Alarm", repeat, sound, snooze, snoozeMin };
    if (alarm) updateAlarm(alarm.id, draft);
    else addAlarm(draft);
    askNotifyPermission();
    close();
  };

  const popup = () => {
    if (!pick) return null;
    const opts = pick === "repeat"
      ? [{ v: "never", label: "Never" }, { v: "daily", label: "Every Day" }]
      : pick === "sound"
        ? SOUNDS.map((s) => ({ v: s.id, label: s.name }))
        : SNOOZE_MIN.map((n) => ({ v: String(n), label: `${n} min` }));
    const current = pick === "repeat" ? (repeat ? "daily" : "never") : pick === "sound" ? sound : String(snoozeMin);
    const choose = (v: string) => {
      if (pick === "repeat") setRepeat(v === "daily");
      if (pick === "sound") { setSound(v); previewSound(v); }
      if (pick === "snooze") setSnoozeMin(Number(v));
      setPick("");
    };
    return (
      <>
        <div onClick={() => setPick("")} style={{ position: "absolute", inset: 0, zIndex: 5 }} aria-hidden="true" />
        <div style={popupStyle(C)} role="dialog" aria-label={pick === "repeat" ? "Repeat" : pick === "sound" ? "Sound" : "Snooze Duration"}>
          {opts.map((o) => (
            <button key={o.v} type="button" onClick={() => choose(o.v)} style={popupRow(C)} aria-label={o.label}>
              <span>{o.label}</span>
              {o.v === current && <span style={{ color: "#ff9f0a" }}>{"\u2713"}</span>}
            </button>
          ))}
        </div>
      </>
    );
  };

  return (
    <div style={sheetStyle(C, open)} role="dialog" aria-label={alarm ? "Edit Alarm" : "Add Alarm"}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "calc(env(safe-area-inset-top) + 12px) 16px 8px" }}>
        <button type="button" aria-label="Close" onClick={close} style={circleBtn(C)}><X /></button>
        <div style={{ fontSize: 17, fontWeight: 600 }}>{alarm ? "Edit Alarm" : "Add Alarm"}</div>
        <button type="button" aria-label="Save alarm" onClick={save} style={circleBtn(C, true)}><Check /></button>
      </div>

      <div style={wheelWrapStyle}>
        <div style={bandStyle(C)} />
        <Wheel label="Hour" items={HOURS} index={hi} onChange={setHi} width={64} color={C.text} />
        <Wheel label="Minute" items={MINUTES} index={mi} onChange={setMi} width={64} color={C.text} />
        <Wheel label="AM or PM" items={MERIDIEM} index={pm ? 1 : 0} onChange={(i) => setPm(i === 1)} width={64} color={C.text} />
      </div>

      <div style={cardStyle(C)}>
        <button type="button" aria-label="Repeat" onClick={() => setPick("repeat")} style={rowStyle(C)}>
          <span>Repeat</span>
          <span style={valueStyle(C)}>{repeat ? "Every Day" : "Never"}<Chevron /></span>
        </button>
        <div style={sepStyle(C)} />
        {typing ? (
          <div style={{ ...rowStyle(C), gap: 12 }}>
            <span>Label</span>
            <input
              autoFocus
              value={label}
              aria-label="Alarm label"
              onChange={(e) => setLabel(e.target.value.slice(0, 28))}
              onBlur={() => setTyping(false)}
              onKeyDown={(e) => { if (e.key === "Enter") setTyping(false); }}
              style={{ flex: 1, background: "transparent", border: 0, outline: "none", color: C.text, fontSize: 17, textAlign: "right" }}
            />
          </div>
        ) : (
          <button type="button" aria-label="Label" onClick={() => setTyping(true)} style={rowStyle(C)}>
            <span>Label</span>
            <span style={valueStyle(C)}>{label}</span>
          </button>
        )}
        <div style={sepStyle(C)} />
        <button type="button" aria-label="Sound" onClick={() => setPick("sound")} style={rowStyle(C)}>
          <span>Sound</span>
          <span style={valueStyle(C)}>{soundName(sound)}<Chevron /></span>
        </button>
        <div style={sepStyle(C)} />
        <div style={{ ...rowStyle(C), cursor: "default" }}>
          <span>Snooze</span>
          <button
            type="button"
            role="switch"
            aria-checked={snooze}
            aria-label="Snooze"
            onClick={() => setSnooze((v) => !v)}
            style={{ width: 51, height: 31, borderRadius: 16, border: 0, position: "relative", background: snooze ? "#30d158" : "rgba(120,120,128,.32)", transition: "background .2s", WebkitTapHighlightColor: "transparent" }}
          >
            <span style={{ position: "absolute", top: 2, left: snooze ? 22 : 2, width: 27, height: 27, borderRadius: 14, background: "#fff", boxShadow: "0 2px 4px rgba(0,0,0,.2)", transition: "left .2s" }} />
          </button>
        </div>
        <div style={sepStyle(C)} />
        <button type="button" aria-label="Snooze Duration" onClick={() => setPick("snooze")} style={rowStyle(C)}>
          <span>Snooze Duration</span>
          <span style={valueStyle(C, true)}>{snoozeMin} min</span>
        </button>
      </div>

      {alarm && (
        <button
          type="button"
          onClick={() => { removeAlarm(alarm.id); close(); }}
          style={{ margin: "18px 16px 0", height: 46, borderRadius: 14, border: 0, background: C.card, color: "#ff453a", fontSize: 17, WebkitTapHighlightColor: "transparent" }}
        >Delete Alarm</button>
      )}

      {popup()}
    </div>
  );
}
