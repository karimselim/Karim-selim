import { websites } from "~/configs";
import { SF } from "~/configs/safariText";
import type { SiteData } from "~/types";

const SANS = "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', Helvetica, Arial, sans-serif";

const Section = ({ title, icon, c, children }: { title: string; icon?: boolean; c: string; children: any }) => (
  <div style={{ padding: "0 18px", marginTop: 26 }}>
    <div style={{ fontSize: 22, fontWeight: 700, color: c, marginBottom: 14, display: "flex", alignItems: "center", gap: 10 }}>
      {icon && <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="7" r="5" /><path d="M3 22c0-5 4-8 9-8s9 3 9 8z" /></svg>}
      {title}
    </div>
    {children}
  </div>
);

const Tile = ({ s, go, dark, c }: { s: SiteData; go: (u: string) => void; dark: boolean; c: string }) => (
  <button aria-label={s.title} onClick={() => (s.inner ? go(s.link) : window.open(s.link, "_blank", "noopener"))} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 7, minWidth: 0 }}>
    <div style={{ width: 61, height: 61, borderRadius: 15, overflow: "hidden", background: dark ? "#2c2c2e" : "#fff", boxShadow: dark ? "none" : "0 1px 4px rgba(0,0,0,.12)" }}>
      {s.img ? <img src={s.img} alt="" draggable={false} style={{ width: "100%", height: "100%", objectFit: "contain" }} /> : null}
    </div>
    <div style={{ fontSize: 12.5, lineHeight: 1.15, color: c, textAlign: "center", maxWidth: 80 }}>{s.title}</div>
  </button>
);

export const SafariStart = ({ go, dark, trackers, onCustomize }: { go: (u: string) => void; dark: boolean; trackers: number; onCustomize: () => void }) => {
  const c = dark ? "#fff" : "#000";
  const sub = dark ? "rgba(235,235,245,.6)" : "rgba(60,60,67,.6)";
  const card = dark ? "#2c2c2e" : "#fff";
  const sites = [...websites.favorites.sites, ...websites.freq.sites].filter((x, i, a) => a.findIndex((y) => y.img === x.img) === i).slice(0, 8);
  return (
    <div className="ios-noscroll" style={{ position: "absolute", top: 0, right: 0, bottom: 0, left: 0, overflowY: "auto", fontFamily: SANS, background: dark ? "#1c1c1e" : "#f2f2f7", color: c }}>
      <div style={{ paddingTop: 34, paddingBottom: 140 }}>
        <Section title={SF.fav} icon c={c}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", rowGap: 18, columnGap: 8 }}>
            {sites.map((s) => <Tile key={s.id} s={s} go={go} dark={dark} c={c} />)}
          </div>
        </Section>
        <Section title={SF.privacy} c={c}>
          <div style={{ background: card, borderRadius: 24, padding: "20px 18px", display: "flex", alignItems: "center", gap: 14 }}>
            <svg width="26" height="30" viewBox="0 0 24 28" fill="currentColor"><path d="M12 1l9 3.5v8.2c0 6-4 10.4-9 12.3C7 23.100 3 18.700 3 12.700V4.500z" /></svg>
            <div style={{ fontSize: 26, fontWeight: 500 }}>{trackers}</div>
            <div style={{ fontSize: 17, lineHeight: 1.3, flex: 1 }}>{SF.trackers}</div>
          </div>
        </Section>
        <div style={{ display: "flex", justifyContent: "center", marginTop: 30 }}>
          <button onClick={onCustomize} style={{ height: 44, padding: "0 24px", borderRadius: 22, background: card, color: c, fontSize: 18, fontWeight: 500 }}>{SF.edit}</button>
        </div>
      </div>
    </div>
  );
};

export const SafariBlocked = ({ url, dark }: { url: string; dark: boolean }) => {
  const host = url.replace(/^https?:\/\//, "").split("/")[0];
  return (
    <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, left: 0, display: "flex", alignItems: "center", justifyContent: "center", background: dark ? "#1c1c1e" : "#f2f2f7", fontFamily: SANS, color: dark ? "#fff" : "#000" }}>
      <div style={{ textAlign: "center", maxWidth: 300, padding: "0 20px", marginTop: -40 }}>
        <div style={{ width: 64, height: 64, borderRadius: 32, margin: "0 auto 18px", display: "flex", alignItems: "center", justifyContent: "center", background: dark ? "rgba(120,120,128,.28)" : "rgba(120,120,128,.16)" }}>
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={dark ? "rgba(235,235,245,.6)" : "rgba(60,60,67,.6)"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 7v6M12 16.5v.5" /></svg>
        </div>
        <div style={{ fontSize: 22, fontWeight: 700 }}>{SF.blockedT}</div>
        <div style={{ fontSize: 15, marginTop: 8, lineHeight: 1.35, color: dark ? "rgba(235,235,245,.6)" : "rgba(60,60,67,.6)" }}>{host} {SF.blockedS}</div>
        <button onClick={() => window.open(url, "_blank", "noopener")} style={{ marginTop: 22, height: 46, padding: "0 26px", borderRadius: 23, background: dark ? "#0a84ff" : "#007aff", color: "#fff", fontSize: 16, fontWeight: 600 }}>{SF.openIn}</button>
      </div>
    </div>
  );
};
