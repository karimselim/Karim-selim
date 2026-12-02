import { format } from "date-fns";

const LockGlyph = ({ open, size = 22 }: { open: boolean; size?: number }) =>
  open ? (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round">
      <rect x="5" y="11" width="14" height="9" rx="2.5" fill="white" fill-opacity="0.25" />
      <path d="M8.5 11 V7.5 a5.5 5.5 0 0 1 10.8 -1.6" />
    </svg>
  ) : (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round">
      <rect x="5" y="11" width="14" height="9" rx="2.5" fill="white" fill-opacity="0.25" />
      <path d="M8 11 V7.5 a4 4 0 0 1 8 0 V11" />
    </svg>
  );

const FaceIdGlyph = ({ size = 24, color = "#4ADE80" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round">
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
    <path d="M9 4.5 7.8 6.5H5a2 2 0 0 0 -2 2V18a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a2 2 0 0 0 -2-2h-2.8L15 4.5H9zm3 5A3.5 3.5 0 1 1 8.5 13 3.5 3.5 0 1 1 12 9.5zm0 2A1.5 1.5 0 1 0 13.5 13 1.5 1.5 0 0 0 12 11.5z" />
  </svg>
);

export const IosIsland = () => (
  <div
    className="absolute inset-x-0 flex justify-center pointer-events-none z-[80]"
    style={{ top: "calc(max(env(safe-area-inset-top), 10px) + 2px)" }}
  >
    <div className="w-[110px] h-[32px] rounded-full bg-black" />
  </div>
);

export default function IosLockScreen({ onUnlock }: { onUnlock: () => void }) {
  const [now, setNow] = useState(new Date());
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [phase, setPhase] = useState<"idle" | "scan" | "open">("idle");
  const [torch, setTorch] = useState(false);
  const [shutter, setShutter] = useState(false);
  const startY = useRef<number | null>(null);

  useEffect(() => {
    const i = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(i);
  }, []);

  const beginScan = () => {
    if (phase !== "idle") return;
    setDragY(0);
    setPhase("scan");
    window.setTimeout(() => setPhase("open"), 1050);
    window.setTimeout(() => onUnlock(), 1550);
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

  const scanning = phase === "scan";

  return (
    <div
      className="absolute inset-0 z-[70] overflow-hidden select-none"
      style={{
        touchAction: "none",
        pointerEvents: phase === "idle" ? undefined : "none",
        transform: phase === "open" ? "scale(1.12)" : `translateY(${-dragY}px)`,
        opacity: phase === "open" ? 0 : 1,
        transition: dragging
          ? "none"
          : phase === "open"
            ? "transform .5s cubic-bezier(.32,.72,.35,1), opacity .45s ease .05s"
            : "transform .3s ease-out"
      }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      <img src="img/ios/wallpaper.jpg" alt="" className="absolute inset-0 size-full object-cover" draggable={false} />
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/45" />
      {/* flashlight: screen lights up; camera: shutter blink */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{ background: "radial-gradient(circle at 50% 30%, rgba(255,255,240,.55), rgba(255,255,240,.18) 70%)", opacity: torch ? 1 : 0 }}
      />
      {shutter && <div className="absolute inset-0 z-[96] bg-white pointer-events-none" style={{ animation: "shutterblink .38s ease-out forwards" }} />}

      {/* Dynamic Island: idle pill -> expands with padlock + green Face ID glyph on scan */}
      <div
        className="absolute inset-x-0 flex justify-center pointer-events-none"
        style={{ top: "calc(max(env(safe-area-inset-top), 10px) + 2px)" }}
      >
        <div
          className="relative h-[34px] rounded-full bg-black flex items-center justify-between overflow-hidden"
          style={{
            width: phase === "idle" ? 122 : 236,
            paddingLeft: phase === "idle" ? 0 : 18,
            paddingRight: phase === "idle" ? 0 : 18,
            transition: "width .38s cubic-bezier(.32,.72,.35,1), padding .38s cubic-bezier(.32,.72,.35,1)"
          }}
        >
          {phase !== "idle" && (
            <>
              <LockGlyph open={phase === "open"} size={20} />
              <span className={scanning ? "animate-[faceidpulse_.55s_ease-in-out_infinite_alternate]" : ""}>
                <FaceIdGlyph size={22} />
              </span>
            </>
          )}
        </div>
      </div>

      {/* lock glyph below the island, hidden while the island takes over */}
      <div
        className="absolute inset-x-0 flex justify-center transition-opacity duration-200"
        style={{ top: "calc(max(env(safe-area-inset-top), 10px) + 42px)", opacity: phase === "idle" ? 1 : 0 }}
      >
        <LockGlyph open={false} />
      </div>

      {/* date + big time, top-left like the reference */}
      <div
        className="absolute left-7 text-white"
        style={{ top: "calc(max(env(safe-area-inset-top), 10px) + 76px)" }}
      >
        <div className="text-[21px] font-medium tracking-wide opacity-95">
          {format(now, "EEEE, d MMMM")}
        </div>
        <div className="text-[88px] leading-[1.02] font-extralight tracking-tight">
          {format(now, "H:mm")}
        </div>
      </div>

      {/* bottom corners: flashlight / camera */}
      <div
        className="absolute inset-x-0 flex justify-between px-8"
        style={{ bottom: "calc(env(safe-area-inset-bottom) + 46px)" }}
      >
        <button
          className={`size-[52px] rounded-full backdrop-blur-xl flex-center transition-colors ${torch ? "bg-white/90" : "bg-black/30 active:bg-white/40"}`}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => { e.stopPropagation(); setTorch((t) => !t); }}
          aria-label="Flashlight"
          aria-pressed={torch}
        >
          <span style={{ filter: torch ? "invert(1)" : "none" }} className="flex"><FlashlightIcon /></span>
        </button>
        <button
          className="size-[52px] rounded-full bg-black/30 backdrop-blur-xl flex-center active:bg-white/40"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => { e.stopPropagation(); setShutter(true); window.setTimeout(() => setShutter(false), 380); }}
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
