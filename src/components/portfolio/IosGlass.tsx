// Shared pieces for the phone apps: glass capsules, floating bars, app frame.
import LiquidGlass from "liquid-glass-react";

export const TOP = "calc(max(env(safe-area-inset-top), 10px) + 74px)";
export const BAR_BOTTOM = "calc(env(safe-area-inset-bottom) + 30px)";

export const GlassBar = ({ light, className = "", style, children }: { light?: boolean; className?: string; style?: React.CSSProperties; children: React.ReactNode }) => (
  <div className={`g26 ${light ? "g26-light" : "g26-dark"} ${className}`} style={style}>{children}</div>
);

export const GlassBtn = ({ light, className = "", onClick, label, children, href }: { light?: boolean; className?: string; onClick?: () => void; label: string; children: React.ReactNode; href?: string }) => {
  const cls = `g26 ${light ? "g26-light" : "g26-dark"} flex items-center justify-center active:scale-95 transition-transform ${className}`;
  if (href) return <a className={cls} href={href} target="_blank" rel="noreferrer" aria-label={label}>{children}</a>;
  return <button className={cls} onClick={onClick} aria-label={label}>{children}</button>;
};

export const Chevron = ({ dir = "left", size = 20 }: { dir?: "left" | "right"; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{ transform: dir === "right" ? "scaleX(-1)" : undefined }}><path d="M15 5l-7 7 7 7" /></svg>
);

// scrolling content that slides under the glass bars
export const Frame = ({ bg, light, bar, children, scrollId }: { bg: string; light?: boolean; bar?: React.ReactNode; children: React.ReactNode; scrollId?: string }) => (
  <div className="h-full relative" style={{ background: bg, color: light ? "#000" : "#fff" }}>
    <div id={scrollId} className="absolute inset-0 overflow-y-auto ios-noscroll select-text" style={{ paddingTop: TOP, paddingBottom: "150px", WebkitOverflowScrolling: "touch" }}>
      {children}
    </div>
    {bar && <div className="absolute inset-x-0 flex justify-center pointer-events-none z-10" style={{ bottom: BAR_BOTTOM }}><div className="pointer-events-auto w-full flex justify-center">{bar}</div></div>}
  </div>
);

// bottom capsule with selectable items (Clock, Files)
export function GlassTabs<T extends string>({ items, value, onChange, light, accent = "#ff9f0a" }: { items: { id: T; label: string; icon: React.ReactNode }[]; value: T; onChange: (v: T) => void; light?: boolean; accent?: string }) {
  return (
    <div className="relative mx-5 h-[58px] w-[calc(100%-40px)]">
    <LiquidGlass cornerRadius={34} displacementScale={48} blurAmount={0.09} saturation={130} aberrationIntensity={1} elasticity={0} overLight={light} padding="6px" className="lg-box lg-tabs" style={{ position: "absolute", top: "50%", left: "50%", width: "100%" }}>
      {items.map((it) => (
        <button key={it.id} onClick={() => onChange(it.id)} aria-label={it.label} className={`flex-1 rounded-[28px] py-1.5 flex flex-col items-center gap-0.5 transition-colors ${value === it.id ? (light ? "g26-sel-light" : "g26-sel") : ""}`} style={{ color: value === it.id ? accent : light ? "#6c6c70" : "rgba(255,255,255,.85)" }}>
          {it.icon}
          <span className="text-[10.5px] font-medium leading-none">{it.label}</span>
        </button>
      ))}
    </LiquidGlass>
    </div>
  );
}
