import type React from "react";

export const ORANGE = "linear-gradient(#ffa51f,#ff9500)";
export const FONT = "-apple-system, 'SF Pro Display', Helvetica, Arial, sans-serif";

export const palette = (dark: boolean) => dark
  ? { bg: "#000", fg: "#fff", num: "linear-gradient(#3a3a3c,#2c2c2e)", numDown: "#5a5a5e", top: "linear-gradient(#6a6a6e,#555559)", topDown: "#8a8a8e", rim: "rgba(255,255,255,.14)", glow: "rgba(255,255,255,.2)", btn: "rgba(60,60,64,.7)", sheet: "#1c1c1e", line: "rgba(255,255,255,.12)", sub: "rgba(255,255,255,.55)", sh: 0.4, shSheet: 0.6 }
  : { bg: "#f2f2f7", fg: "#000", num: "linear-gradient(#ffffff,#f7f7fa)", numDown: "#d1d1d6", top: "linear-gradient(#dcdce1,#cfcfd5)", topDown: "#b4b4bb", rim: "rgba(0,0,0,.06)", glow: "rgba(255,255,255,.9)", btn: "rgba(255,255,255,.85)", sheet: "#fff", line: "rgba(60,60,67,.18)", sub: "rgba(60,60,67,.6)", sh: 0.08, shSheet: 0.18 };
export type Pal = ReturnType<typeof palette>;

export const glassBtnStyle = (C: Pal): React.CSSProperties => ({ width: 48, height: 48, borderRadius: 24, display: "flex", alignItems: "center", justifyContent: "center", background: C.btn, boxShadow: `inset 0 1px 0 ${C.glow}, inset 0 0 0 .5px ${C.rim}, 0 2px 10px rgba(0,0,0,${C.sh})`, border: 0, color: C.fg, WebkitTapHighlightColor: "transparent" });
// iOS-style menu pop: scales and fades from the button it belongs to, springs open, closes faster.
export const sheetStyle = (C: Pal, top: string, side: "left" | "right", open: boolean): React.CSSProperties => ({
  position: "absolute", [side]: 20, top, zIndex: 3, width: side === "left" ? 280 : 230, borderRadius: 24, background: C.sheet,
  boxShadow: `inset 0 0 0 .5px ${C.rim}, 0 12px 40px rgba(0,0,0,${C.shSheet})`, paddingBlock: 6, paddingInline: 18, maxHeight: 320, overflow: "auto",
  transformOrigin: `top ${side}`,
  opacity: open ? 1 : 0, transform: open ? "scale(1)" : "scale(.35)", pointerEvents: open ? "auto" : "none",
  transition: open ? "transform .5s cubic-bezier(.3,1.4,.5,1), opacity .18s ease-out" : "transform .2s cubic-bezier(.4,0,1,1), opacity .16s ease-in"
});
export const keyShadow = (C: Pal, kind: string) => `inset 0 1px 0 ${kind === "op" ? "rgba(255,255,255,.35)" : C.glow}, inset 0 0 0 .5px ${C.rim}, 0 3px 10px rgba(0,0,0,${C.sh * 0.9})`;
