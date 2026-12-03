import type React from "react";

// Now-playing card on the phone home screen: glass, cover art, and a thin progress line.
export const musicCardStyle: React.CSSProperties = {
  position: "absolute", left: 20, right: 20, bottom: "calc(env(safe-area-inset-bottom) + 62px)",
  display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 22, border: 0,
  background: "rgba(30,34,44,.55)", backdropFilter: "blur(20px) saturate(1.6)", WebkitBackdropFilter: "blur(20px) saturate(1.6)",
  boxShadow: "inset 0 0 0 .5px rgba(255,255,255,.14), 0 8px 24px rgba(0,0,0,.28)",
  color: "#fff", overflow: "hidden", WebkitTapHighlightColor: "transparent", zIndex: 4
};

export const musicCover: React.CSSProperties = { width: 44, height: 44, borderRadius: 10, objectFit: "cover", flexShrink: 0 };

export const musicBtn: React.CSSProperties = { width: 34, height: 34, borderRadius: 17, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,.18)", flexShrink: 0 };

export const musicProgress: React.CSSProperties = { position: "absolute", left: 12, right: 12, bottom: 5, height: 2, borderRadius: 1, background: "rgba(255,255,255,.18)" };

export const musicProgressFill = (pct: number): React.CSSProperties => ({ width: `${Math.round(pct * 100)}%`, height: "100%", borderRadius: 1, background: "rgba(255,255,255,.85)", transition: "width .3s linear" });
