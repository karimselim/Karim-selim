import { enterFullScreen } from "~/utils/screen";

const isStandalone = () =>
  window.matchMedia("(display-mode: standalone)").matches || (navigator as any).standalone === true;

export default function FullscreenBanner() {
  const [show, setShow] = useState(false);
  const [visible, setVisible] = useState(false);
  const canFs = !!(document.documentElement.requestFullscreen || (document.documentElement as any).webkitRequestFullscreen);

  useEffect(() => {
    if (isStandalone()) return;
    const a = setTimeout(() => { setShow(true); setVisible(true); }, 900);
    return () => clearTimeout(a);
  }, []);
  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => setVisible(false), 9000);
    return () => clearTimeout(t);
  }, [visible]);
  useEffect(() => {
    if (!visible) { const t = setTimeout(() => setShow(false), 400); return () => clearTimeout(t); }
  }, [visible]);

  if (!show) return null;
  return (
    <div
      className="fixed left-1/2 z-[9999] w-[calc(100%-16px)] max-w-sm"
      style={{
        top: "max(env(safe-area-inset-top), 8px)",
        transform: `translateX(-50%) translateY(${visible ? "0" : "-140%"})`,
        transition: "transform .4s cubic-bezier(.2,.9,.3,1.1)"
      }}
      role="status"
    >
      <div className="flex gap-3 items-center rounded-[22px] p-3 backdrop-blur-2xl bg-zinc-800/80 text-white border border-white/15 shadow-2xl">
        <img src="logo/logo192.png" alt="" className="size-10 rounded-[10px] shrink-0" />
        <div className="min-w-0 flex-1">
          <div className="flex justify-between text-[11px] text-zinc-400"><span>KARIM SELIM</span><span>now</span></div>
          <div className="text-[14px] font-semibold leading-tight">Best viewed in full screen</div>
          <div className="text-[12px] text-zinc-300 leading-snug">
            {canFs ? "Go full screen for the full experience." : "Tap Share, then Add to Home Screen. It opens full screen like an app."}
          </div>
        </div>
        {canFs ? (
          <button
            className="shrink-0 px-3 py-1.5 rounded-full bg-sky-500 text-white text-[13px] font-semibold active:opacity-70"
            onClick={() => { enterFullScreen(); setVisible(false); }}
          >
            Go
          </button>
        ) : (
          <button className="shrink-0 text-zinc-400 text-lg px-1" onClick={() => setVisible(false)} aria-label="Dismiss">×</button>
        )}
      </div>
    </div>
  );
}
