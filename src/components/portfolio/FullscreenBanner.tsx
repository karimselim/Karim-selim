import { enterFullScreen } from "~/utils/screen";

const isStandalone = () =>
  window.matchMedia("(display-mode: standalone)").matches || (navigator as any).standalone === true;
const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

const ShareGlyph = () => (
  <svg width="18" height="22" viewBox="0 0 18 22" fill="none" stroke="#0a84ff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ display: "inline", verticalAlign: "-5px" }}>
    <path d="M9 14V1.5M5.2 5 9 1.2 12.8 5M5 8H3.5A1.5 1.5 0 0 0 2 9.5v9A1.5 1.5 0 0 0 3.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 14.5 8H13" />
  </svg>
);

export default function FullscreenBanner() {
  const [show, setShow] = useState(false);
  const [visible, setVisible] = useState(false);
  const [help, setHelp] = useState(false);
  const drag = useRef<number | null>(null);
  const moved = useRef(0);
  const t0 = useRef(0);
  const el = useRef<HTMLDivElement>(null);
  const isDesktop = window.innerWidth >= 768 && !window.matchMedia("(pointer: coarse)").matches;
  const root = document.documentElement as any;
  const canFs = !!(root.requestFullscreen || root.webkitRequestFullscreen) && !(isIOS() && !/iPad/.test(navigator.userAgent) && navigator.maxTouchPoints > 0 && window.innerWidth < 600);

  useEffect(() => {
    if (isStandalone()) return;
    let a: ReturnType<typeof setTimeout>;
    const showBanner = () => {
      a = setTimeout(() => { setShow(true); requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true))); }, 1200);
    };
    // on the phone lock screen, wait until after the unlock
    if (document.body.classList.contains("ios-locked")) {
      window.addEventListener("ios-unlock", showBanner, { once: true });
      return () => window.removeEventListener("ios-unlock", showBanner);
    }
    showBanner();
    return () => clearTimeout(a);
  }, []);
  useEffect(() => {
    if (!visible || help) return;
    const t = setTimeout(() => setVisible(false), 9000);
    return () => clearTimeout(t);
  }, [visible, help]);
  useEffect(() => {
    if (!visible && show) { const t = setTimeout(() => setShow(false), 500); return () => clearTimeout(t); }
  }, [visible, show]);

  const act = () => {
    if (canFs) {
      try {
        const r = (root.requestFullscreen || root.webkitRequestFullscreen).call(root, { navigationUI: "hide" });
        if (r && r.catch) r.catch(() => setHelp(true));
      } catch { setHelp(true); }
      setVisible(false);
    } else {
      setHelp(true);
      setVisible(false);
    }
  };

  if (!show && !help) return null;
  return (
    <>
      <div
        ref={el}
        className="fixed z-[9999] left-2 right-2 mx-auto max-w-[420px] touch-none"
        style={{
          top: "max(env(safe-area-inset-top), 8px)",
          transform: visible ? "translateY(0)" : "translateY(-150%)",
          opacity: visible ? 1 : 0,
          transition: "transform .45s cubic-bezier(.2,.9,.25,1), opacity .3s ease"
        }}
        onPointerDown={(e) => {
          drag.current = e.clientY;
          moved.current = 0;
          t0.current = performance.now();
          (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (drag.current === null || !el.current) return;
          const dy = e.clientY - drag.current;
          moved.current = Math.max(moved.current, Math.abs(dy));
          // follow the finger upwards, resist a little when pulled down (iOS rubber band)
          const y = dy < 0 ? dy : Math.pow(dy, 0.7);
          el.current.style.transition = "none";
          el.current.style.transform = `translateY(${y}px)`;
        }}
        onPointerUp={(e) => {
          if (drag.current === null) return;
          const dy = e.clientY - drag.current;
          const v = dy / Math.max(1, performance.now() - t0.current); // px per ms
          drag.current = null;
          if (!el.current) return;
          if (dy < -28 || v < -0.5) {
            // fling away with the current velocity
            el.current.style.transition = "transform .32s cubic-bezier(.3,.7,.4,1), opacity .32s ease";
            el.current.style.transform = "translateY(-160%)";
            el.current.style.opacity = "0";
            setTimeout(() => setVisible(false), 320);
          } else {
            // spring back
            el.current.style.transition = "transform .5s cubic-bezier(.34,1.56,.64,1)";
            el.current.style.transform = "translateY(0)";
          }
        }}
        onPointerCancel={() => {
          drag.current = null;
          if (el.current) { el.current.style.transition = "transform .5s cubic-bezier(.34,1.56,.64,1)"; el.current.style.transform = "translateY(0)"; }
        }}
        onClick={() => { if (moved.current < 6) act(); }}
        role="alert"
      >
        <div
          className="flex gap-3 items-start rounded-[26px] px-4 py-3 shadow-[0_8px_30px_rgba(0,0,0,.28)]"
          style={{ background: "rgba(242,242,247,.78)", backdropFilter: "blur(30px) saturate(1.8)", WebkitBackdropFilter: "blur(30px) saturate(1.8)", color: "#000" }}
        >
          <img src="logo/logo192.png" alt="" className="size-[38px] rounded-[9px] shrink-0 mt-0.5" />
          <div className="min-w-0 flex-1">
            <div className="flex justify-between items-baseline">
              <span className="text-[15px] font-semibold leading-tight">Full screen</span>
              <span className="text-[13px] text-black/50">now</span>
            </div>
            <div className="text-[15px] leading-snug text-black/85">
              {canFs ? (isDesktop ? "Double-click anywhere to view this portfolio in full screen." : "Tap to view this portfolio in full screen.") : "Add to Home Screen to open this portfolio in full screen."}
            </div>
          </div>
        </div>
      </div>
      {help && (
        <div className="fixed inset-0 z-[10000] flex flex-col items-center justify-end pb-24 px-6 bg-black/50" onClick={() => setHelp(false)}>
          <div className="rounded-3xl bg-white text-black p-5 max-w-sm w-full text-center shadow-2xl">
            <div className="text-lg font-semibold mb-2">Open it full screen</div>
            <ol className="text-left text-[15px] space-y-2 list-decimal ml-5">
              <li>Tap the Share button <ShareGlyph /> in Safari.</li>
              <li>Choose <b>Add to Home Screen</b>.</li>
              <li>Open <b>Karim</b> from your Home Screen. No browser bars.</li>
            </ol>
            <div className="mt-4 text-sky-600 font-semibold">Got it</div>
          </div>
          <div className="text-white text-3xl mt-3">↓</div>
        </div>
      )}
    </>
  );
}
