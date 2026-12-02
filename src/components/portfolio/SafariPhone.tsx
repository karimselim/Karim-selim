import { websites, wallpapers } from "~/configs";
import { SF } from "~/configs/safariText";
import type { SiteData } from "~/types";

const SANS = "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', Helvetica, Arial, sans-serif";

const Grid = ({ title, sites, go, dark }: { title: string; sites: SiteData[]; go: (u: string) => void; dark: boolean }) => (
  <div style={{ padding: "0 22px", marginTop: 22 }}>
    <div style={{ fontSize: 21, fontWeight: 700, color: "#fff", textShadow: "0 1px 6px rgba(0,0,0,.45)", marginBottom: 12 }}>{title}</div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", rowGap: 16, columnGap: 8 }}>
      {sites.map((s) => (
        <button key={s.id} aria-label={s.title} onClick={() => (s.inner ? go(s.link) : window.open(s.link, "_blank", "noopener"))} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, minWidth: 0 }}>
          <div style={{ width: 60, height: 60, borderRadius: 14, overflow: "hidden", boxShadow: dark ? "0 2px 8px rgba(0,0,0,.5)" : "0 2px 8px rgba(0,0,0,.25)", background: "#fff" }}>
            {s.img ? <img src={s.img} alt="" draggable={false} style={{ width: "100%", height: "100%", objectFit: "contain" }} /> : null}
          </div>
          <div style={{ fontSize: 11.5, lineHeight: 1.15, color: "#fff", textAlign: "center", textShadow: "0 1px 4px rgba(0,0,0,.6)", maxWidth: 76 }}>{s.title}</div>
        </button>
      ))}
    </div>
  </div>
);

export const SafariStart = ({ go, dark, trackers }: { go: (u: string) => void; dark: boolean; trackers: number }) => (
  <div className="ios-noscroll" style={{ position: "absolute", top: 0, right: 0, bottom: 0, left: 0, overflowY: "auto", fontFamily: SANS, backgroundImage: `url(${dark ? wallpapers.nightPhone : wallpapers.dayPhone})`, backgroundSize: "cover", backgroundPosition: "center" }}>
    <div style={{ minHeight: "100%", paddingTop: 70, paddingBottom: 140, background: dark ? "linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.55))" : "linear-gradient(rgba(0,0,0,.12),rgba(0,0,0,.3))" }}>
      <Grid title={SF.fav} sites={websites.favorites.sites} go={go} dark={dark} />
      <Grid title={SF.links} sites={websites.freq.sites} go={go} dark={dark} />
      <div style={{ padding: "0 22px", marginTop: 26 }}>
        <div style={{ fontSize: 21, fontWeight: 700, color: "#fff", textShadow: "0 1px 6px rgba(0,0,0,.45)", marginBottom: 12 }}>{SF.privacy}</div>
        <div className={`g26 g26-s ${dark ? "g26-dark" : "g26-light"}`} style={{ borderRadius: 22, padding: "14px 16px", display: "flex", alignItems: "center", gap: 14, color: dark ? "#fff" : "#000" }}>
          <svg width="30" height="34" viewBox="0 0 24 28" fill="currentColor"><path d="M12 1l9 3.5v8.2c0 6-4 10.4-9 12.3C7 23.100 3 18.700 3 12.700V4.500z" /></svg>
          <div style={{ fontSize: 28, fontWeight: 600 }}>{trackers}</div>
          <div style={{ fontSize: 13.5, lineHeight: 1.3, flex: 1 }}>{SF.trackers}</div>
        </div>
      </div>
    </div>
  </div>
);

export const SafariBlocked = ({ url, dark }: { url: string; dark: boolean }) => {
  const host = url.replace(/^https?:\/\//, "").split("/")[0];
  return (
    <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, left: 0, display: "flex", alignItems: "center", justifyContent: "center", background: dark ? "#000" : "#f2f2f7", fontFamily: SANS, color: dark ? "#fff" : "#000" }}>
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
