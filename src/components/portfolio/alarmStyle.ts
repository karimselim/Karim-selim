import type React from "react";

// Add/Edit Alarm screen, matched to the iOS screen Karim sent: dark sheet, wheel picker, one grouped
// card with Repeat / Label / Sound / Snooze / Snooze Duration.
export const alarmPal = (dark: boolean) => dark
  ? { bg: "#1c1c1e", card: "#2c2c2e", line: "rgba(255,255,255,.13)", text: "#fff", value: "rgba(235,235,245,.6)", circle: "#2c2c2e", band: "rgba(120,120,128,.34)", popup: "#2c2c2e", popupRim: "rgba(255,255,255,.1)" }
  : { bg: "#f2f2f7", card: "#fff", line: "rgba(60,60,67,.16)", text: "#000", value: "rgba(60,60,67,.6)", circle: "rgba(120,120,128,.14)", band: "rgba(120,120,128,.18)", popup: "#fff", popupRim: "rgba(0,0,0,.08)" };
export type AlarmPal = ReturnType<typeof alarmPal>;

export const sheetStyle = (C: AlarmPal, open: boolean): React.CSSProperties => ({
  position: "absolute", inset: 0, zIndex: 30, background: C.bg, color: C.text,
  borderRadius: 30, overflow: "hidden", display: "flex", flexDirection: "column",
  transform: open ? "translateY(0)" : "translateY(100%)",
  transition: "transform .34s cubic-bezier(.32,.72,0,1)"
});

export const circleBtn = (C: AlarmPal, orange = false): React.CSSProperties => ({
  width: 44, height: 44, borderRadius: 22, border: 0, display: "flex", alignItems: "center", justifyContent: "center",
  background: orange ? "#ff9f0a" : C.circle, color: orange ? "#1c1c1e" : C.text, cursor: "pointer",
  WebkitTapHighlightColor: "transparent"
});

export const rowStyle = (C: AlarmPal): React.CSSProperties => ({
  display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%",
  height: 46, paddingInline: 18, background: "transparent", border: 0, color: C.text,
  fontSize: 17, textAlign: "left", WebkitTapHighlightColor: "transparent"
});

export const sepStyle = (C: AlarmPal): React.CSSProperties => ({ height: 0.5, background: C.line, marginLeft: 18 });

export const valueStyle = (C: AlarmPal, orange = false): React.CSSProperties => ({ display: "flex", alignItems: "center", gap: 6, color: orange ? "#ff9f0a" : C.value });

export const cardStyle = (C: AlarmPal): React.CSSProperties => ({ margin: "0 16px", borderRadius: 14, background: C.card, overflow: "hidden" });

export const wheelWrapStyle: React.CSSProperties = { position: "relative", display: "flex", justifyContent: "center", height: 200, margin: "8px 18px 16px" };

export const bandStyle = (C: AlarmPal): React.CSSProperties => ({ position: "absolute", left: 0, right: 0, top: "50%", height: 36, marginTop: -18, borderRadius: 11, background: C.band, pointerEvents: "none" });

export const colStyle = (width: number): React.CSSProperties => ({
  position: "relative", width, height: "100%", overflowY: "auto", scrollSnapType: "y mandatory", scrollbarWidth: "none",
  textAlign: "center", outline: "none", touchAction: "pan-y",
  maskImage: "linear-gradient(to bottom, transparent, #000 26%, #000 74%, transparent)",
  WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 26%, #000 74%, transparent)"
});

export const itemStyle = (color: string): React.CSSProperties => ({ height: 36, lineHeight: "36px", scrollSnapAlign: "center", fontSize: 23, color, fontVariantNumeric: "tabular-nums", cursor: "pointer" });

export const popupStyle = (C: AlarmPal): React.CSSProperties => ({
  position: "absolute", left: 24, right: 24, top: "34%", zIndex: 6, background: C.popup, borderRadius: 18, overflow: "hidden",
  boxShadow: `0 24px 60px rgba(0,0,0,.45), inset 0 0 0 .5px ${C.popupRim}`, paddingBlock: 6
});

export const popupRow = (C: AlarmPal): React.CSSProperties => ({
  display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", height: 48, paddingInline: 18,
  background: "transparent", border: 0, color: C.text, fontSize: 17, WebkitTapHighlightColor: "transparent"
});
