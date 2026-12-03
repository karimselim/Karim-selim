import { useSyncExternalStore } from "react";

// One audio element for the home screen player. It keeps playing while Karim moves around the phone,
// and it is created on the first tap so the browser's autoplay rules are satisfied.
interface MusicSnapshot {
  playing: boolean;
  cur: number;
  dur: number;
}

let el: HTMLAudioElement | null = null;
let snap: MusicSnapshot = { playing: false, cur: 0, dur: 0 };
const subs = new Set<() => void>();
const emit = () => {
  for (const f of subs) f();
};

export const subscribeMusic = (f: () => void) => {
  subs.add(f);
  return () => {
    subs.delete(f);
  };
};
export const getMusic = () => snap;
export const useMusic = () => useSyncExternalStore(subscribeMusic, getMusic, getMusic);

const ensure = (src: string) => {
  if (el) return el;
  const a = new Audio(src);
  a.loop = true;
  a.preload = "metadata";
  a.addEventListener("play", () => { snap = { ...snap, playing: true }; emit(); });
  a.addEventListener("pause", () => { snap = { ...snap, playing: false }; emit(); });
  a.addEventListener("loadedmetadata", () => { snap = { ...snap, dur: a.duration || 0 }; emit(); });
  a.addEventListener("timeupdate", () => {
    if (Math.floor(a.currentTime) === Math.floor(snap.cur)) return;
    snap = { ...snap, cur: a.currentTime, dur: a.duration || snap.dur };
    emit();
  });
  el = a;
  return a;
};

export const toggleMusic = (src: string) => {
  const a = ensure(src);
  if (a.paused) void a.play().catch(() => undefined);
  else a.pause();
};
