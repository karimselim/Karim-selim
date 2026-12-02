// Pull-down panels: top-left = Notification Center, top-right = Control Center.
// Brightness in Control Center really dims the phone screen (overlay in Mobile).
interface CenterProps {
  dragY: number; // 0 = closed, panel follows the finger
  open: boolean;
  onClose: () => void;
}

const panelStyle = (dragY: number, open: boolean): React.CSSProperties => ({
  transform: open && dragY === 0 ? "translateY(0)" : `translateY(calc(-100% + ${dragY}px))`,
  transition: dragY > 0 ? "none" : "transform .3s cubic-bezier(.32,.72,.35,1)"
});

export const NotificationCenter = ({ dragY, open, onClose }: CenterProps) => {
  const now = new Date();
  return (
    <div
      className="absolute inset-0 z-[75] bg-black/45 backdrop-blur-2xl text-white flex flex-col"
      style={panelStyle(dragY, open)}
      onClick={onClose}
    >
      <div className="pt-16 pb-3 text-center">
        <div className="text-[17px] font-semibold">{now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</div>
        <div className="text-6xl font-extralight">{now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit", hour12: false })}</div>
      </div>
      <div className="px-4 space-y-3" onClick={(e) => e.stopPropagation()}>
        <button
          className="w-full text-left rounded-2xl bg-white/20 backdrop-blur-xl p-3.5 active:bg-white/30"
          onClick={() => { document.documentElement.requestFullscreen?.().catch(() => {}); onClose(); }}
        >
          <div className="flex items-center gap-2 text-[13px] text-white/80">
            <span className="size-6 rounded-md bg-sky-500 text-white flex-center text-[11px] font-bold">K</span>
            PORTFOLIO
            <span className="ml-auto text-white/60">now</span>
          </div>
          <div className="mt-1.5 font-semibold text-[15px]">Full screen</div>
          <div className="text-[14px] text-white/85">Tap to view this portfolio in full screen.</div>
        </button>
        <div className="rounded-2xl bg-white/20 backdrop-blur-xl p-3.5">
          <div className="flex items-center gap-2 text-[13px] text-white/80">
            <span className="size-6 rounded-md bg-yellow-400 text-black flex-center text-[11px] font-bold">!</span>
            TIPS
            <span className="ml-auto text-white/60">now</span>
          </div>
          <div className="mt-1.5 font-semibold text-[15px]">Swipe from the top right</div>
          <div className="text-[14px] text-white/85">Pull down from the top-right corner for Control Center, top-left for notifications.</div>
        </div>
      </div>
    </div>
  );
};

const Toggle = ({ on, onTap, label, icon, active = "#0a84ff" }: { on: boolean; onTap: () => void; label: string; icon: JSX.Element; active?: string }) => (
  <button className="flex flex-col items-center gap-1.5" onClick={onTap} aria-label={label} aria-pressed={on}>
    <span className="size-[46px] rounded-full flex-center transition-colors" style={{ background: on ? active : "rgba(60,60,67,.55)" }}>
      {icon}
    </span>
    <span className="text-[10px] text-white/90">{label}</span>
  </button>
);

export const ControlCenter = ({ dragY, open, onClose, brightness, setBrightness }: CenterProps & { brightness: number; setBrightness: (v: number) => void }) => {
  const [wifi, setWifi] = useState(true);
  const [bt, setBt] = useState(true);
  const [cell, setCell] = useState(true);
  const [airplane, setAirplane] = useState(false);
  const [dnd, setDnd] = useState(false);
  const [lock, setLock] = useState(false);

  const airplaneTap = () => {
    const v = !airplane;
    setAirplane(v);
    if (v) { setWifi(false); setBt(false); setCell(false); }
  };

  const glyph = (d: string) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
  );

  return (
    <div
      className="absolute inset-0 z-[75] bg-black/45 backdrop-blur-2xl text-white"
      style={panelStyle(dragY, open)}
      onClick={onClose}
    >
      <div className="pt-16 px-6 grid grid-cols-2 gap-4" onClick={(e) => e.stopPropagation()}>
        <div className="rounded-3xl bg-white/15 backdrop-blur-xl p-4 grid grid-cols-2 gap-3">
          <Toggle on={airplane} onTap={airplaneTap} label="Airplane" active="#ff9500" icon={glyph("M10.5 13.5 3 11l1.5-1.5 5 .5 4-5.5c.8-1 2.5-1 3 0 .4.8-.2 2.2-1 3l-3.5 4 .5 5L11 18z")} />
          <Toggle on={cell} onTap={() => setCell((v) => !v)} label="Cellular" active="#30d158" icon={glyph("M4 20V10M9 20V6M14 20v-8M19 20V4")} />
          <Toggle on={wifi} onTap={() => setWifi((v) => !v)} label="Wi-Fi" icon={glyph("M2.5 8.5a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01")} />
          <Toggle on={bt} onTap={() => setBt((v) => !v)} label="Bluetooth" icon={glyph("M6.5 7l11 10-5.5 3V4l5.5 3-11 10")} />
        </div>
        <div className="grid grid-rows-2 gap-4">
          <button className="rounded-3xl bg-white/15 backdrop-blur-xl p-3.5 text-left" onClick={() => setDnd((v) => !v)} aria-pressed={dnd}>
            <span className={`size-8 rounded-full flex-center ${dnd ? "bg-[#bf5af2]" : "bg-black/40"}`}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="#fff"><path d="M20 13.5A8.5 8.5 0 0 1 10.5 4 8.5 8.5 0 1 0 20 13.5z" /></svg>
            </span>
            <div className="mt-2 text-[13px] font-semibold">Do Not<br />Disturb</div>
          </button>
          <button className="rounded-3xl bg-white/15 backdrop-blur-xl p-3.5 text-left" onClick={() => setLock((v) => !v)} aria-pressed={lock}>
            <span className={`size-8 rounded-full flex-center ${lock ? "bg-[#ff453a]" : "bg-black/40"}`}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
            </span>
            <div className="mt-2 text-[13px] font-semibold">Rotation<br />Lock</div>
          </button>
        </div>
        <div className="col-span-2 rounded-3xl bg-white/15 backdrop-blur-xl p-4">
          <div className="flex items-center gap-3">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff"><circle cx="12" cy="12" r="5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke="#fff" strokeWidth="2" strokeLinecap="round"/></svg>
            <input
              type="range"
              min={20}
              max={100}
              value={brightness}
              onChange={(e) => setBrightness(parseInt(e.target.value, 10))}
              className="flex-1 accent-white"
              aria-label="Brightness"
            />
          </div>
          <div className="mt-1 text-[11px] text-white/70">Brightness · {brightness}% (dims this phone screen)</div>
        </div>
      </div>
    </div>
  );
};
