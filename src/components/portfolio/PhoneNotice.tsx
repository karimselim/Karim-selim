import { NOTICE } from "./phoneNoticeText";

const SHOW_MS = 6500;

export default function PhoneNotice() {
  const [show, setShow] = useState(false);
  const [visible, setVisible] = useState(false);
  const el = useRef<HTMLDivElement>(null);
  const start = useRef<number | null>(null);
  const moved = useRef(0);
  const t0 = useRef(0);

  useEffect(() => {
    let a: ReturnType<typeof setTimeout>;
    try { if (sessionStorage.getItem("phone-notice")) return; sessionStorage.setItem("phone-notice", "1"); } catch { /* private mode */ }
    const run = () => { a = setTimeout(() => { setShow(true); requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true))); }, 900); };
    // the welcome sheet goes first; the banner follows once it is closed
    let waiting = false;
    try { waiting = sessionStorage.getItem("welcome-sheet") === "open"; } catch { /* private mode */ }
    if (waiting) window.addEventListener("welcome-closed", run, { once: true });
    else run();
    return () => { clearTimeout(a); window.removeEventListener("welcome-closed", run); };
  }, []);
  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => setVisible(false), SHOW_MS);
    return () => clearTimeout(t);
  }, [visible]);
  useEffect(() => {
    if (!visible && show) { const t = setTimeout(() => setShow(false), 600); return () => clearTimeout(t); }
  }, [visible, show]);

  if (!show) return null;
  return (
    <div
      ref={el}
      role="status"
      aria-live="polite"
      style={{
        position: "fixed", zIndex: 9999, left: 8, right: 8, top: "max(env(safe-area-inset-top), 8px)", touchAction: "none",
        transform: visible ? "translateY(0)" : "translateY(-150%)",
        opacity: visible ? 1 : 0,
        transition: "transform .5s cubic-bezier(.2,.9,.25,1), opacity .3s cubic-bezier(.4,0,.2,1)"
      }}
      onPointerDown={(e) => {
        start.current = e.clientY; moved.current = 0; t0.current = performance.now();
        (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (start.current === null || !el.current) return;
        const dy = e.clientY - start.current;
        moved.current = Math.max(moved.current, Math.abs(dy));
        el.current.style.transition = "none";
        el.current.style.transform = `translateY(${dy < 0 ? dy : Math.pow(dy, 0.7)}px)`;
      }}
      onPointerUp={(e) => {
        if (start.current === null || !el.current) return;
        const dy = e.clientY - start.current;
        const v = dy / Math.max(1, performance.now() - t0.current);
        start.current = null;
        if (moved.current < 6 || dy < -24 || v < -0.5) {
          el.current.style.transition = "transform .32s cubic-bezier(.3,.7,.4,1), opacity .32s cubic-bezier(.4,0,.2,1)";
          el.current.style.transform = "translateY(-160%)";
          el.current.style.opacity = "0";
          setTimeout(() => setVisible(false), 320);
        } else {
          el.current.style.transition = "transform .5s cubic-bezier(.34,1.56,.64,1)";
          el.current.style.transform = "translateY(0)";
        }
      }}
      onPointerCancel={() => {
        start.current = null;
        if (el.current) { el.current.style.transition = "transform .5s cubic-bezier(.34,1.56,.64,1)"; el.current.style.transform = "translateY(0)"; }
      }}
    >
      <div
        style={{
          display: "flex", gap: 12, alignItems: "flex-start", borderRadius: 28, padding: "12px 16px",
          // the iOS 26 notification: dark glass in either theme, so the banner reads the same over
          // the light and the dark wallpaper
          background: "linear-gradient(rgba(34,34,38,.74), rgba(12,12,14,.84))",
          backdropFilter: "blur(30px) saturate(1.8)", WebkitBackdropFilter: "blur(30px) saturate(1.8)",
          boxShadow: "0 12px 34px rgba(0,0,0,.42), inset 0 0 0 .5px rgba(255,255,255,.16), inset 0 1px 0 rgba(255,255,255,.1)",
          color: "#fff"
        }}
      >
        <img src="logo/logo192.png" alt="" style={{ width: 38, height: 38, borderRadius: 9, flexShrink: 0, marginTop: 2 }} />
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.25 }}>{NOTICE.title}</span>
            <span style={{ fontSize: 13, color: "rgba(235,235,245,.55)" }}>{NOTICE.when}</span>
          </div>
          <div style={{ fontSize: 15, lineHeight: 1.3, color: "rgba(255,255,255,.88)" }}>{NOTICE.body}</div>
        </div>
      </div>
    </div>
  );
}
