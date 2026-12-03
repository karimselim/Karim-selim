import type React from "react";

// Now-playing widget on the phone home screen, drawn like the iOS Music widget Karim sent:
// a dark rounded card with the cover art on the left, title and artist to its right,
// and the red double note in the top right corner.
export const musicCardStyle: React.CSSProperties = {
  position: "absolute", left: 20, right: 20, bottom: "calc(env(safe-area-inset-bottom) + 62px)",
  display: "flex", alignItems: "center", gap: 14, padding: 16, borderRadius: 28, border: 0,
  background: "linear-gradient(rgba(62,62,64,.86), rgba(10,10,12,.93))",
  backdropFilter: "blur(26px) saturate(1.7)", WebkitBackdropFilter: "blur(26px) saturate(1.7)",
  boxShadow: "inset 0 0 0 .5px rgba(255,255,255,.13), inset 0 1px 0 rgba(255,255,255,.08), 0 14px 34px rgba(0,0,0,.38)",
  color: "#fff", overflow: "hidden", textAlign: "left", WebkitTapHighlightColor: "transparent", zIndex: 4
};

export const musicCover: React.CSSProperties = {
  width: 118, height: 118, borderRadius: 14, objectFit: "cover", flexShrink: 0,
  boxShadow: "inset 0 0 0 .5px rgba(255,255,255,.14), 0 4px 14px rgba(0,0,0,.3)"
};

export const musicText: React.CSSProperties = { flex: 1, minWidth: 0, paddingRight: 24 };

export const musicTitle: React.CSSProperties = { fontSize: 15, fontWeight: 600, lineHeight: 1.25, color: "#fff" };

export const musicArtist: React.CSSProperties = { fontSize: 13, lineHeight: 1.3, color: "rgba(255,255,255,.62)", marginTop: 2 };

// the red double note sits in the top right corner of the widget, like the iOS Music one
export const musicNote: React.CSSProperties = { position: "absolute", top: 16, right: 16, display: "flex", pointerEvents: "none" };

export const musicBtn: React.CSSProperties = {
  width: 30, height: 30, borderRadius: 15, display: "flex", alignItems: "center", justifyContent: "center",
  background: "rgba(255,255,255,.16)", flexShrink: 0, marginTop: 12
};
