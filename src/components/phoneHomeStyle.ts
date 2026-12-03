import type React from "react";

// Timings measured frame by frame from Karim's iPhone screen recording (30 fps):
// swipe: Search fades out in ~0.12s, then the dots fade in over ~0.2s (slightly blurred at first).
// idle: ~0.85s after the swipe starts the dots fade out (~0.1s), then Search fades in over ~0.15-0.2s.
export const HOLD_MS = 650; // after the finger lifts, which is ~0.85s after a normal swipe starts

export const pillStyle: React.CSSProperties = {
  position: "absolute", left: "50%", bottom: "calc(env(safe-area-inset-bottom) + 12px)", transform: "translateX(-50%)",
  width: 116, height: 36, borderRadius: 18, background: "rgba(38,48,66,.38)", backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)",
  boxShadow: "inset 0 0 0 .5px rgba(255,255,255,.12)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 5
};

const layer = (on: boolean, inMs: number, delay: number, outMs: number): React.CSSProperties => ({
  position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
  opacity: on ? 1 : 0, filter: on ? "blur(0px)" : "blur(3px)", pointerEvents: on ? "auto" : "none",
  transition: on
    ? `opacity ${inMs}ms ease-out ${delay}ms, filter ${inMs}ms ease-out ${delay}ms`
    : `opacity ${outMs}ms ease-in, filter ${outMs}ms ease-in`
});
export const searchLayer = (on: boolean) => ({ ...layer(on, 180, 100, 120), pointerEvents: "none" as const });
export const dotsLayer = (on: boolean) => layer(on, 200, 120, 100);

export const searchText: React.CSSProperties = { display: "flex", alignItems: "center", gap: 6, color: "rgba(255,255,255,.85)", fontSize: 15, fontWeight: 500, fontFamily: "-apple-system, 'SF Pro Text', Helvetica, Arial, sans-serif" };

// 8px dot inside a 24px touch target; negative margins keep the dots 16px apart (original look).
export const dotButton = (current: boolean): React.CSSProperties => ({
  width: 24, height: 24, padding: 8, marginInline: -4, borderRadius: 12, border: 0, backgroundClip: "content-box", boxSizing: "border-box",
  backgroundColor: current ? "#fff" : "rgba(255,255,255,.4)", transition: "background-color .2s", WebkitTapHighlightColor: "transparent"
});
