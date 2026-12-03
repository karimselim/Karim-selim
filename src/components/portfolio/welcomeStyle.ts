import type React from "react";

export const welcomePalette = (dark: boolean) => dark
  ? { sheet: "#1c1c1e", fg: "#fff", sub: "rgba(235,235,245,.65)", grab: "rgba(235,235,245,.3)", sec: "rgba(120,120,128,.32)", secFg: "#fff", dim: "rgba(0,0,0,.5)" }
  : { sheet: "#ffffff", fg: "#000", sub: "rgba(60,60,67,.7)", grab: "rgba(60,60,67,.3)", sec: "rgba(120,120,128,.12)", secFg: "#000", dim: "rgba(0,0,0,.32)" };
export type WP = ReturnType<typeof welcomePalette>;

export const welcomeDimStyle = (P: WP, on: boolean): React.CSSProperties => ({ position: "fixed", inset: 0, zIndex: 9998, background: P.dim, opacity: on ? 1 : 0, transition: "opacity .35s cubic-bezier(.4,0,.2,1)" });

export const welcomeSheetStyle = (P: WP, on: boolean): React.CSSProperties => ({
  position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 9999, background: P.sheet, color: P.fg,
  borderTopLeftRadius: 32, borderTopRightRadius: 32, paddingInline: 22, paddingTop: 10,
  paddingBottom: "calc(env(safe-area-inset-bottom) + 28px)",
  boxShadow: "0 -8px 40px rgba(0,0,0,.25)",
  transform: on ? "translateY(0)" : "translateY(105%)", transition: "transform .5s cubic-bezier(.2,.9,.25,1)",
  fontFamily: "-apple-system, 'SF Pro Display', Helvetica, Arial, sans-serif", touchAction: "none"
});

export const welcomeGrabStyle = (P: WP): React.CSSProperties => ({ width: 40, height: 5, borderRadius: 3, background: P.grab, marginInline: "auto", marginBottom: 22 });
export const welcomeTitleStyle: React.CSSProperties = { fontSize: 32, fontWeight: 700, letterSpacing: -0.4, lineHeight: 1.1 };
export const welcomeBodyStyle = (P: WP): React.CSSProperties => ({ fontSize: 17, lineHeight: 1.35, color: P.sub, marginTop: 10, marginBottom: 22 });
export const welcomeBtnStyle = (P: WP, primary: boolean): React.CSSProperties => ({
  display: "block", width: "100%", height: 52, borderRadius: 16, border: 0, marginTop: 10, fontSize: 17, fontWeight: primary ? 600 : 500,
  background: primary ? "#0a84ff" : P.sec, color: primary ? "#fff" : P.secFg, WebkitTapHighlightColor: "transparent", touchAction: "manipulation"
});
