// Shared pieces for the phone apps: glass capsules, floating bars, app frame.
// Bottom tab capsules use the TabBar from @nkanish/liquidglass-ui (MIT):
// real glisse lens refraction instead of hand-tuned CSS glass.
import { TabBar } from "@nkanish/liquidglass-ui";
import "@nkanish/liquidglass-ui/styles.css";

export const TOP = "16px"; // the experiment window bar already clears the notch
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
    <div className={`mx-5 w-[calc(100%-40px)] lg-tabs-host ${light ? "lg-tabs-light" : "lg-tabs-dark"}`} style={{ ["--lg-tab-accent" as string]: accent }}>
      <TabBar
        items={items.map((it) => ({ value: it.id, label: it.label, icon: it.icon }))}
        value={value}
        onValueChange={(v) => onChange(v as T)}
        aria-label="Tabs"
      />
    </div>
  );
}
