import { createPortal } from "react-dom";
import { user } from "~/configs";

export default function AboutMac({ close }: { close: () => void }) {
  const rows: [string, string][] = [
    ["Chip", "Apple M4 Pro"],
    ["Memory", "24 GB"],
    ["Serial number", "H9XQ4L7K2M"],
    ["macOS", "Tahoe 26"]
  ];
  return createPortal(
    <div className="fixed inset-0 z-[9000] flex items-center justify-center" onMouseDown={close}>
      <div
        className="w-[300px] rounded-[14px] text-center text-black shadow-2xl border border-white/40 overflow-hidden"
        style={{ background: "rgba(246,246,248,.82)", backdropFilter: "blur(40px) saturate(1.8)", WebkitBackdropFilter: "blur(40px) saturate(1.8)" }}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="traffic-lights flex pl-3 pt-3 pb-1">
          <button className="tl-btn" style={{ background: "#ff5f57", borderColor: "#e2463f" }} onClick={close} aria-label="Close">
            <svg width="8" height="8" viewBox="0 0 8 8" className="icon" fill="none" stroke="#4d0000" strokeWidth="1.3" strokeLinecap="round"><path d="M1.2 1.2l5.6 5.6M6.8 1.2L1.2 6.8" /></svg>
          </button>
          <span className="tl-dis" /><span className="tl-dis" />
        </div>
        <div className="mx-auto mt-2 size-[120px] rounded-[28px] flex items-center justify-center text-white" style={{ background: "linear-gradient(160deg,#3a3a3c,#000)" }}><span className="i-ri:apple-fill" style={{ fontSize: 76 }} /></div>
        <div className="mt-3 text-[22px] font-bold tracking-tight">macOS Tahoe</div>
        <div className="text-[12px] text-black/50">Version 26</div>
        <div className="mt-4 text-[13px] font-semibold">{user.name}'s MacBook Pro</div>
        <div className="text-[11px] text-black/50">MacBook Pro (14-inch, 2025)</div>
        <div className="mt-3 mx-6 pb-5 space-y-1 text-[12px] text-left">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between"><span className="text-black/50">{k}</span><span>{v}</span></div>
          ))}
        </div>
      </div>
    </div>
  , document.body);
}
