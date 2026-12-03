import { useEffect, useRef, useState } from "react";
import { WELCOME } from "./welcomeText";
import { welcomePalette, welcomeDimStyle, welcomeSheetStyle, welcomeGrabStyle, welcomeTitleStyle, welcomeBodyStyle, welcomeBtnStyle } from "./welcomeStyle";

// Phone only. Slides up once per visit, swipe down or tap outside to close.
const KEY = "welcome-sheet";

export default function WelcomeSheet() {
  const dark = useStore((st) => st.dark);
  const [mount, setMount] = useState(false);
  const [on, setOn] = useState(false);
  const el = useRef<HTMLDivElement>(null);
  const start = useRef<number | null>(null);
  const t0 = useRef(0);

  useEffect(() => {
    try { if (sessionStorage.getItem(KEY)) return; sessionStorage.setItem(KEY, "open"); } catch { return; }
    const a = setTimeout(() => { setMount(true); requestAnimationFrame(() => requestAnimationFrame(() => setOn(true))); }, 500);
    return () => clearTimeout(a);
  }, []);

  const close = (then?: () => void) => {
    setOn(false);
    try { sessionStorage.setItem(KEY, "done"); } catch { /* private mode */ }
    setTimeout(() => { setMount(false); window.dispatchEvent(new CustomEvent("welcome-closed")); then?.(); }, 420);
  };
  const openApp = (name: string) => close(() => (document.querySelector(`button[aria-label="${name}"]`) as HTMLElement | null)?.click());

  if (!mount) return null;
  const P = welcomePalette(dark);
  return (
    <>
      <div style={welcomeDimStyle(P, on)} onClick={() => close()} />
      <div
        ref={el}
        role="dialog"
        aria-label="Welcome"
        style={welcomeSheetStyle(P, on)}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest("button")) return;
          start.current = e.clientY; t0.current = performance.now();
          (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (start.current === null || !el.current) return;
          const dy = Math.max(0, e.clientY - start.current);
          el.current.style.transition = "none";
          el.current.style.transform = `translateY(${dy}px)`;
        }}
        onPointerUp={(e) => {
          if (start.current === null || !el.current) return;
          const dy = e.clientY - start.current;
          const v = dy / Math.max(1, performance.now() - t0.current);
          start.current = null;
          el.current.style.transition = "";
          if (dy > 90 || v > 0.5) { el.current.style.transform = ""; close(); }
          else el.current.style.transform = "";
        }}
      >
        <div style={welcomeGrabStyle(P)} />
        <div style={welcomeTitleStyle}>{WELCOME.title}</div>
        <div style={welcomeBodyStyle(P)}>{WELCOME.body}</div>
        <button style={welcomeBtnStyle(P, true)} onClick={() => openApp("CV")}>{WELCOME.cv}</button>
        <button style={welcomeBtnStyle(P, false)} onClick={() => openApp("Case studies")}>{WELCOME.cases}</button>
        <button style={welcomeBtnStyle(P, false)} onClick={() => close()}>{WELCOME.explore}</button>
      </div>
    </>
  );
}
