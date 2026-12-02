import { format } from "date-fns";

// iOS-style blue wave wallpaper (inline SVG so it scales to any phone)
const Wall = () => (
  <svg
    className="absolute inset-0 size-full"
    viewBox="0 0 390 844"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden
  >
    <defs>
      <linearGradient id="ioslk-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#74b6ee" />
        <stop offset="0.45" stopColor="#3580db" />
        <stop offset="1" stopColor="#1650c2" />
      </linearGradient>
      <filter id="ioslk-soft" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="26" />
      </filter>
    </defs>
    <rect width="390" height="844" fill="url(#ioslk-bg)" />
    <path
      d="M-40 300 C 90 210, 250 340, 430 230 L 430 350 C 250 450, 90 330, -40 420 Z"
      fill="#f2faff"
      opacity="0.92"
      filter="url(#ioslk-soft)"
    />
    <ellipse cx="90" cy="500" rx="190" ry="100" fill="#7fc0f5" opacity="0.45" filter="url(#ioslk-soft)" />
    <path
      d="M-40 640 C 110 560, 290 720, 430 590 L 430 844 L -40 844 Z"
      fill="#0f3ea8"
      opacity="0.45"
      filter="url(#ioslk-soft)"
    />
  </svg>
);

const LockGlyph = ({ open }: { open: boolean }) =>
  open ? (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round">
      <rect x="5" y="11" width="14" height="9" rx="2.5" fill="white" fill-opacity="0.25" />
      <path d="M8.5 11 V7.5 a5.5 5.5 0 0 1 10.8 -1.6" />
    </svg>
  ) : (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round">
      <rect x="5" y="11" width="14" height="9" rx="2.5" fill="white" fill-opacity="0.25" />
      <path d="M8 11 V7.5 a4 4 0 0 1 8 0 V11" />
    </svg>
  );

const FaceIdGlyph = () => (
  <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.1" strokeLinecap="round">
    <path d="M4 8 V5.5 A1.5 1.5 0 0 1 5.5 4 H8" />
    <path d="M16 4 h2.5 A1.5 1.5 0 0 1 20 5.5 V8" />
    <path d="M20 16 v2.5 a1.5 1.5 0 0 1 -1.5 1.5 H16" />
    <path d="M8 20 H5.5 A1.5 1.5 0 0 1 4 18.5 V16" />
    <path d="M9 9.2 v1.6" />
    <path d="M15 9.2 v1.6" />
    <path d="M12 9 v4 a1.2 1.2 0 0 1 -1.2 1.2" />
    <path d="M9.2 16.4 a4.4 4.4 0 0 0 5.6 0" />
  </svg>
);

const FlashlightIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
    <path d="M7 2h10v3l-2.5 3.5V22h-5V8.5L7 5V2zm3.5 8a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z" />
  </svg>
);

const CameraIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
    <path d="M9 4.5 7.8 6.5H5a2 2 0 0 0 -2 2V18a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a2 2 0 0 0 -2-2h-2.8L15 4.5H9zm3 5A3.5 3.5 0 1 1 8.5 13 3.5 3.5 0 0 1 12 9.5zm0 2A1.5 1.5 0 1 0 13.5 13 1.5 1.5 0 0 0 12 11.5z" />
  </svg>
);

export default function IosLockScreen({ onUnlock }: { onUnlock: () => void }) {
  const [now, setNow] = useState(new Date());
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [phase, setPhase] = useState<"idle" | "scan" | "open">("idle");
  const startY = useRef<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const i = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(i);
  }, []);

  const beginScan = () => {
    if (phase !== "idle") return;
    setDragY(0);
    setPhase("scan");
    window.setTimeout(() => setPhase("open"), 1250);
    window.setTimeout(() => onUnlock(), 1850);
  };

  const onDown = (e: React.PointerEvent) => {
    if (phase !== "idle") return;
    startY.current = e.clientY;
    setDragging(true);
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (startY.current === null || phase !== "idle") return;
    setDragY(Math.max(0, startY.current - e.clientY));
  };
  const onUp = () => {
    if (startY.current === null) return;
    const d = dragY;
    startY.current = null;
    setDragging(false);
    if (d > 110) beginScan();
    else setDragY(0);
  };

  return (
    <div
      ref={rootRef}
      className="absolute inset-0 z-[70] overflow-hidden select-none"
      style={{
        touchAction: "none",
        transform: phase === "open" ? "translateY(-100%)" : `translateY(${-dragY}px)`,
        transition: dragging
          ? "none"
          : phase === "open"
            ? "transform .55s cubic-bezier(.32,.72,.35,1)"
            : "transform .3s ease-out"
      }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      <Wall />

      {/* lock glyph */}
      <div
        className="absolute inset-x-0 flex justify-center"
        style={{ top: "calc(max(env(safe-area-inset-top), 10px) + 6px)" }}
      >
        <span className={phase === "scan" ? "animate-[lockshake_.5s_ease-in-out]" : ""}>
          <LockGlyph open={phase === "open"} />
        </span>
      </div>

      {/* date + big time, top-left like the reference */}
      <div
        className="absolute left-7 text-white"
        style={{ top: "calc(max(env(safe-area-inset-top), 10px) + 56px)" }}
      >
        <div className="text-[21px] font-medium tracking-wide opacity-95">
          {format(now, "EEEE, d MMMM")}
        </div>
        <div className="text-[88px] leading-[1.02] font-extralight tracking-tight">
          {format(now, "H:mm")}
        </div>
      </div>

      {/* Face ID scanning overlay */}
      {phase !== "idle" && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[2px]">
          <div className="relative flex items-center justify-center">
            {phase === "scan" && (
              <span className="absolute size-28 rounded-full border-[3px] border-white/25 border-t-white animate-spin" />
            )}
            <span className={phase === "scan" ? "animate-[faceidpulse_.6s_ease-in-out_infinite_alternate]" : "scale-105 transition-transform"}>
              <FaceIdGlyph />
            </span>
          </div>
        </div>
      )}

      {/* bottom corners: flashlight / camera */}
      <div
        className="absolute inset-x-0 flex justify-between px-8"
        style={{ bottom: "calc(env(safe-area-inset-bottom) + 46px)" }}
      >
        <button
          className="size-[52px] rounded-full bg-black/30 backdrop-blur-xl flex-center active:bg-white/40"
          onPointerDown={(e) => e.stopPropagation()}
          aria-label="Flashlight"
        >
          <FlashlightIcon />
        </button>
        <button
          className="size-[52px] rounded-full bg-black/30 backdrop-blur-xl flex-center active:bg-white/40"
          onPointerDown={(e) => e.stopPropagation()}
          aria-label="Camera"
        >
          <CameraIcon />
        </button>
      </div>

      {/* home indicator */}
      <div
        className="absolute inset-x-0 flex justify-center"
        style={{ bottom: "calc(env(safe-area-inset-bottom) + 8px)" }}
      >
        <span className="w-36 h-[5px] rounded-full bg-white/90" />
      </div>
    </div>
  );
}
