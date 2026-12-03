import React from "react";
import { projects, type Project } from "~/data/content";
import { L } from "~/configs/booksText";
import { session } from "~/stores/session";
import { Content } from "~/components/apps/Bear";

type Tab = "home" | "library" | "store";
type View = { t: "book" | "read"; slug: string } | { t: "list"; kind: string } | null;

const SERIF = 'ui-serif, "New York", "Iowan Old Style", Georgia, serif';
const SANS = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif';
const KEY = "kn-books-library";

const ART: { [k: string]: { bg: string; fg: string; art: React.ReactNode } } = {
  "vendure-testing": {
    bg: "linear-gradient(160deg,#1fa37a,#0b5f4a)", fg: "#eafff6",
    art: <g fill="none" stroke="#eafff6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M30 62h40l-4 30H34z" fill="rgba(255,255,255,.14)" /><path d="M40 62c0-14 20-14 20 0" /><path d="M41 76l6 6 12-12" strokeWidth="4" /></g>
  },
  mosdev: {
    bg: "linear-gradient(160deg,#4b5a86,#1e2437)", fg: "#e8ecff",
    art: <g><rect x="26" y="58" width="12" height="34" rx="3" fill="#7fa4ff" /><rect x="44" y="46" width="12" height="46" rx="3" fill="#a9c1ff" /><rect x="62" y="66" width="12" height="26" rx="3" fill="#5f84e6" /><path d="M24 96h52" stroke="#e8ecff" strokeWidth="2.5" strokeLinecap="round" /></g>
  },
  "again-please": {
    bg: "linear-gradient(160deg,#2bb7a4,#0e6a66)", fg: "#e6fffb",
    art: <g fill="none" stroke="#e6fffb" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M34 52h32l-4 40H38z" fill="rgba(255,255,255,.16)" /><path d="M32 52h36" /><path d="M42 74a9 9 0 1 1 3 7" /><path d="M41 69v6h6" /></g>
  },
  "coffee-nation": {
    bg: "linear-gradient(160deg,#8a5a3b,#3b2418)", fg: "#fff2e4",
    art: <g fill="none" stroke="#fff2e4" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M30 62h38v14a16 16 0 0 1-16 16h-6a16 16 0 0 1-16-16z" fill="rgba(255,255,255,.14)" /><path d="M68 66h5a7 7 0 0 1 0 14h-6" /><path d="M42 50c-3-4 3-6 0-10M54 50c-3-4 3-6 0-10" strokeWidth="2.4" /></g>
  }
};

export const Cover = ({ p, w }: { p: Project; w: number }) => {
  const a = ART[p.slug];
  const h = w * 1.5;
  const name = p.slug === "mosdev" ? "MOSDEV" : p.title;
  return (
    <div style={{ width: w, height: h, borderRadius: Math.max(3, w * 0.04), background: a.bg, position: "relative", overflow: "hidden", flexShrink: 0, boxShadow: "0 6px 16px rgba(0,0,0,.28), inset 2px 0 0 rgba(255,255,255,.18), inset -1px 0 0 rgba(0,0,0,.2)", color: a.fg, fontFamily: SERIF }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: w * 0.055, background: "linear-gradient(90deg,rgba(0,0,0,.28),rgba(255,255,255,.08),transparent)" }} />
      <div style={{ position: "absolute", left: w * 0.1, right: w * 0.08, top: h * 0.07, fontWeight: 700, fontSize: w * 0.15, lineHeight: 1.08, letterSpacing: -0.2 }}>{name}</div>
      <svg viewBox="0 0 100 150" style={{ position: "absolute", left: 0, top: h * 0.1, width: w, height: h * 0.9 }}>{a.art}</svg>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: h * 0.045, textAlign: "center", fontSize: w * 0.075, letterSpacing: w * 0.012, textTransform: "uppercase", opacity: 0.9 }}>{L.author}</div>
    </div>
  );
};

const statLine = (p: Project) => {
  const s = p.stats[p.stats.length - 1];
  if (!s) return p.kind;
  const w = p.slug === "vendure-testing" ? p.stats[0] : s;
  const unit = p.slug === "vendure-testing" ? "tests" : p.slug === "coffee-nation" ? "products" : "bugs";
  return w.value + " " + unit;
};
const bugCount = (p: Project) => parseInt(p.stats[p.stats.length - 1]?.value, 10) || 0;
const KINDS = [L.qa, L.real];
const inKind = (k: string) => projects.filter((p) => (k === L.qa ? p.slug === "vendure-testing" || p.slug === "coffee-nation" : p.slug === "mosdev" || p.slug === "again-please"));
const byBugs = [...projects].sort((a, b) => bugCount(b) - bugCount(a));

const Glass = ({ dark, className = "", style, onClick, label, children }: { dark: boolean; className?: string; style?: React.CSSProperties; onClick?: () => void; label?: string; children: React.ReactNode }) => {
  const cls = `g26 g26-s ${dark ? "g26-dark" : "g26-light"} ${className}`;
  if (onClick) return <button className={cls} style={{ display: "flex", alignItems: "center", justifyContent: "center", ...style }} onClick={onClick} aria-label={label}>{children}</button>;
  return <div className={cls} style={{ display: "flex", alignItems: "center", justifyContent: "center", ...style }}>{children}</div>;
};

const Ico = {
  home: <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.2l9 7.3V21a1 1 0 0 1-1 1h-5.5v-6.5h-5V22H4a1 1 0 0 1-1-1V10.5z" /></svg>,
  lib: <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="4" width="4" height="16" rx="1" /><rect x="9" y="4" width="4" height="16" rx="1" /><path d="M15.3 5.6l3.8-1 2.7 14.6-3.8 1z" /></svg>,
  store: <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M8.2 6.6V6a3.8 3.8 0 0 1 7.6 0v.6h1.7a2 2 0 0 1 2 1.8l1 10.4A2.2 2.2 0 0 1 18.3 21H5.7a2.2 2.2 0 0 1-2.2-2.2l1-10.4a2 2 0 0 1 2-1.8zm1.8 0h4V6a2 2 0 0 0-4 0z" /></svg>,
  search: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>,
  back: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>,
  more: <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><circle cx="3.5" cy="10" r="1.8" /><circle cx="10" cy="10" r="1.8" /><circle cx="16.5" cy="10" r="1.8" /></svg>,
  sort: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 7h16M7 12h10M10 17h4" /></svg>,
  chev: <svg width="9" height="14" viewBox="0 0 8 14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 1l6 6-6 6" /></svg>
};

export default function BooksApp() {
  const dark = useStore((s) => s.dark);
  const [tab, setTab] = useState<Tab>("home");
  const [view, setView] = useState<View>(null);
  const [searching, setSearching] = useState(false);
  const [q, setQ] = useState("");
  const [menu, setMenu] = useState("");
  const [lib, setLib] = useState<string[]>(() => { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; } });
  const [sortT, setSortT] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const pillRef = useRef<HTMLDivElement>(null);
  const pillAt = useRef<{ left: number; width: number } | null>(null);
  const saveLib = (n: string[]) => { setLib(n); try { localStorage.setItem(KEY, JSON.stringify(n)); } catch { /* storage blocked */ } };
  const toggle = (slug: string) => saveLib(lib.includes(slug) ? lib.filter((x) => x !== slug) : [...lib, slug]);

  const fg = dark ? "#fff" : "#000";
  const sub = dark ? "rgba(235,235,245,.6)" : "rgba(60,60,67,.6)";
  const bg = dark ? "#000" : "#fff";
  const card = dark ? "#1c1c1e" : "#f2f2f7";
  const blue = dark ? "#0a84ff" : "#007aff";
  const sep = dark ? "rgba(84,84,88,.6)" : "rgba(60,60,67,.18)";
  const goHome = () => window.dispatchEvent(new CustomEvent("phone-home"));

  const open = (slug: string) => { setSearching(false); setMenu(""); setView({ t: "book", slug }); };
  const bookRef = useRef<View>(null);
  bookRef.current = view;
  const stRef = useRef({ searching, menu });
  stRef.current = { searching, menu };

  useEffect(() => {
    const onBack = (e: Event) => {
      const d = (e as CustomEvent).detail;
      const st = stRef.current;
      const v = bookRef.current;
      if (st.menu) { d.handled = true; setMenu(""); return; }
      if (st.searching) { d.handled = true; setSearching(false); return; }
      if (v) { d.handled = true; setView(v.t === "read" ? { t: "book", slug: v.slug } : null); return; }
    };
    const onGo = (e: Event) => { const id = (e as CustomEvent).detail; if (projects.some((p) => p.slug === id)) open(id); };
    window.addEventListener("phone-back", onBack);
    window.addEventListener("bear-go", onGo);
    if (session.pendingBear && projects.some((p) => p.slug === session.pendingBear)) { open(session.pendingBear); session.pendingBear = ""; }
    return () => { window.removeEventListener("phone-back", onBack); window.removeEventListener("bear-go", onGo); };
  }, []);

  useEffect(() => { scroller.current?.scrollTo({ top: 0 }); }, [tab, view]);


  const Shelf = ({ title, items, onTitle }: { title: string; items: Project[]; onTitle?: () => void }) => (
    <div style={{ marginTop: 26 }}>
      <button onClick={onTitle} style={{ display: "flex", alignItems: "center", gap: 6, padding: "0 20px", fontSize: 22, fontWeight: 700, fontFamily: SERIF, color: fg, letterSpacing: -0.3 }}>{title}<span style={{ color: sub, marginTop: 2 }}>{Ico.chev}</span></button>
      <div className="ios-noscroll" style={{ display: "flex", gap: 14, overflowX: "auto", padding: "14px 20px 4px" }}>
        {items.map((p) => (
          <button key={p.slug} onClick={() => open(p.slug)} aria-label={p.title} style={{ width: 118, flexShrink: 0, textAlign: "left" }}>
            <Cover p={p} w={118} />
            <div style={{ marginTop: 8, fontSize: 13, fontWeight: 600, color: fg, lineHeight: 1.2 }}>{p.title}</div>
            <div style={{ marginTop: 2, fontSize: 12, color: sub }}>{statLine(p)}</div>
          </button>
        ))}
      </div>
    </div>
  );

  const Title = ({ children, right }: { children: React.ReactNode; right?: React.ReactNode }) => (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "26px 20px 0" }}>
      <div style={{ fontFamily: SERIF, fontSize: 34, fontWeight: 700, letterSpacing: -0.5, color: fg }}>{children}</div>
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>{right}</div>
    </div>
  );

  const Fan = ({ items }: { items: Project[] }) => (
    <div style={{ position: "relative", width: 112, height: 96, flexShrink: 0 }}>
      {items.map((p, i) => (
        <div key={p.slug} style={{ position: "absolute", right: i * 38, top: 10 - i * 4, transform: `rotate(${i ? -6 : 5}deg)`, zIndex: items.length - i }}><Cover p={p} w={56} /></div>
      ))}
    </div>
  );

  const renderHome = () => (
    <>
      {Title({ right: (
        <>
          <Glass dark={dark} className="rounded-full" style={{ width: 46, height: 46, flexDirection: "column", gap: 0 }}><div style={{ fontSize: 15, fontWeight: 700, lineHeight: 1 }}>{projects.length}</div></Glass>
          <div style={{ width: 46, height: 46, borderRadius: 23, background: "linear-gradient(145deg,#8e8e93,#48484a)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 16 }}>{L.initials}</div>
        </>
      ), children: L.home })}
      <div style={{ padding: "4px 20px 0", fontSize: 12, color: sub, textAlign: "right", marginRight: 56, marginTop: -2 }}>{L.ring}</div>
      <div style={{ padding: "18px 20px 0", fontSize: 22, fontWeight: 700, fontFamily: SERIF, color: fg }}>{L.explore}</div>
      <div style={{ padding: "12px 20px 0", display: "flex", flexDirection: "column", gap: 12 }}>
        {KINDS.map((k) => (
          <button key={k} onClick={() => setView({ t: "list", kind: k })} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "16px 12px 16px 18px", borderRadius: 20, background: card, textAlign: "left", color: fg }}>
            <div><div style={{ fontFamily: SERIF, fontSize: 19, fontWeight: 700, lineHeight: 1.15 }}>{k}</div><div style={{ fontSize: 13, color: sub, marginTop: 4 }}>{inKind(k).length} {L.ring}</div></div>
            {Fan({ items: inKind(k) })}
          </button>
        ))}
      </div>
      {Shelf({ title: L.shelfBugs, items: byBugs, onTitle: () => setView({ t: "list", kind: L.shelfBugs }) })}
    </>
  );

  const renderLibrary = () => {
    const items = projects.filter((p) => lib.includes(p.slug)).sort((a, b) => (sortT ? a.title.localeCompare(b.title) : lib.indexOf(b.slug) - lib.indexOf(a.slug)));
    return (
      <>
        {Title({ right: (
          <>
            <Glass dark={dark} className="rounded-full" style={{ width: 46, height: 46 }} onClick={() => setSortT((v) => !v)} label="Sort">{Ico.sort}</Glass>
            <Glass dark={dark} className="rounded-full" style={{ width: 46, height: 46 }} onClick={() => setMenu(menu ? "" : "lib")} label="More">{Ico.more}</Glass>
          </>
        ), children: L.library })}
        {menu === "lib" && (
          <Glass dark={dark} className="gpop rounded-[22px]" style={{ position: "absolute", right: 20, top: 100, width: 220, zIndex: 30, padding: "6px 0" }}>
            <button onClick={() => { saveLib([]); setMenu(""); }} style={{ width: "100%", textAlign: "left", padding: "12px 18px", fontSize: 16, color: "#ff453a" }}>{L.removeAll}</button>
          </Glass>
        )}
        {items.length === 0 ? (
          <div style={{ marginTop: 150, textAlign: "center", padding: "0 40px", color: fg }}>
            <div style={{ fontFamily: SERIF, fontSize: 24, fontWeight: 700 }}>{L.emptyT}</div>
            <div style={{ marginTop: 8, fontSize: 15, color: sub, lineHeight: 1.35 }}>{L.emptyS}</div>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, padding: "24px 20px 0", justifyItems: "center" }}>
            {items.map((p) => (
              <button key={p.slug} onClick={() => open(p.slug)} aria-label={p.title} style={{ textAlign: "left", width: 150 }}>
                <Cover p={p} w={150} />
                <div style={{ marginTop: 8, fontSize: 13, fontWeight: 600, color: fg }}>{p.title}</div>
                <div style={{ fontSize: 12, color: sub }}>{statLine(p)}</div>
              </button>
            ))}
          </div>
        )}
      </>
    );
  };

  const hero = (k: string, sub2: string, items: Project[]) => (
    <div key={k} style={{ width: "calc(100% - 40px)", flexShrink: 0, scrollSnapAlign: "start", borderRadius: 22, overflow: "hidden", position: "relative", height: 230, background: items[0] ? ART[items[0].slug].bg : card }}>
      <div style={{ padding: "18px 18px 0", color: "#fff" }}>
        <div style={{ fontSize: 11, letterSpacing: 1, opacity: 0.8, fontWeight: 600 }}>{L.featured}</div>
        <div style={{ fontFamily: SERIF, fontSize: 26, fontWeight: 700, marginTop: 4, lineHeight: 1.1 }}>{k}</div>
        <div style={{ fontSize: 13, marginTop: 6, opacity: 0.85, maxWidth: 190 }}>{sub2}</div>
      </div>
      <div style={{ position: "absolute", right: 14, bottom: -16, display: "flex", gap: 10 }}>
        {items.map((p, i) => <button key={p.slug} aria-label={p.title} onClick={() => open(p.slug)} style={{ transform: `translateY(${i ? 10 : 0}px)` }}><Cover p={p} w={78} /></button>)}
      </div>
    </div>
  );

  const renderStore = () => (
    <>
      {Title({ right: (<Glass dark={dark} className="rounded-full" style={{ height: 40, padding: "0 16px", fontSize: 15, fontWeight: 600, gap: 6 }} onClick={() => setMenu(menu ? "" : "sec")} label="Sections">{L.sections}</Glass>), children: L.store })}
      {menu === "sec" && (
        <Glass dark={dark} className="gpop rounded-[22px]" style={{ position: "absolute", right: 20, top: 88, width: 240, zIndex: 30, padding: "6px 0" }}>
          {KINDS.map((k) => <button key={k} onClick={() => { setMenu(""); setView({ t: "list", kind: k }); }} style={{ width: "100%", textAlign: "left", padding: "12px 18px", fontSize: 16, color: fg }}>{k}</button>)}
        </Glass>
      )}
      <div className="ios-noscroll" style={{ display: "flex", gap: 12, overflowX: "auto", padding: "18px 20px 0", scrollSnapType: "x mandatory", scrollPaddingLeft: 20 }}>
        {hero(L.qa, L.heroQa, inKind(L.qa))}
        {hero(L.real, L.heroReal, inKind(L.real))}
      </div>
      {Shelf({ title: L.qa, items: inKind(L.qa), onTitle: () => setView({ t: "list", kind: L.qa }) })}
      {Shelf({ title: L.real, items: inKind(L.real), onTitle: () => setView({ t: "list", kind: L.real }) })}
    </>
  );

  const Back = ({ onClick }: { onClick: () => void }) => (
    <div style={{ position: "absolute", left: 16, top: 26, zIndex: 20 }}><Glass dark={dark} className="rounded-full" style={{ width: 46, height: 46 }} onClick={onClick} label={L.pageBack}>{Ico.back}</Glass></div>
  );

  const renderList = (kind: string) => {
    const items = kind === L.shelfBugs ? byBugs : inKind(kind);
    return (
      <>
        {Back({ onClick: () => setView(null) })}
        <div style={{ padding: "90px 20px 0", fontFamily: SERIF, fontSize: 32, fontWeight: 700, color: fg, letterSpacing: -0.4 }}>{kind}</div>
        <div style={{ padding: "10px 20px 0" }}>
          {items.map((p) => (
            <button key={p.slug} onClick={() => open(p.slug)} style={{ display: "flex", gap: 14, width: "100%", textAlign: "left", padding: "14px 0", borderTop: `0.5px solid ${sep}`, color: fg }}>
              <Cover p={p} w={72} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: SERIF, fontSize: 18, fontWeight: 700 }}>{p.title}</div>
                <div style={{ fontSize: 13, color: sub, marginTop: 2 }}>{L.author}</div>
                <div style={{ fontSize: 13.5, marginTop: 8, lineHeight: 1.3, color: sub }}>{p.summary}</div>
              </div>
            </button>
          ))}
        </div>
      </>
    );
  };

  const renderBook = (slug: string) => {
    const p = projects.find((x) => x.slug === slug)!;
    const has = lib.includes(slug);
    return (
      <>
        {Back({ onClick: () => setView(null) })}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 84 }}>
          <Cover p={p} w={190} />
          <div style={{ fontFamily: SERIF, fontSize: 26, fontWeight: 700, marginTop: 22, textAlign: "center", padding: "0 24px", color: fg, lineHeight: 1.12 }}>{p.title}</div>
          <div style={{ color: blue, fontSize: 17, marginTop: 6 }}>{L.author}</div>
          <div style={{ color: sub, fontSize: 13, marginTop: 4, letterSpacing: 0.4, textTransform: "uppercase" }}>{p.kind}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 0, margin: "22px 20px 0", borderTop: `0.5px solid ${sep}`, borderBottom: `0.5px solid ${sep}`, padding: "12px 0" }}>
          {p.stats.map((s, i) => (
            <div key={s.label} style={{ flex: 1, textAlign: "center", borderLeft: i ? `0.5px solid ${sep}` : "none", padding: "0 6px" }}>
              <div style={{ fontFamily: SERIF, fontSize: 24, fontWeight: 700, color: fg }}>{s.value}</div>
              <div style={{ fontSize: 11, color: sub, marginTop: 2, lineHeight: 1.2 }}>{s.label}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 12, padding: "18px 20px 0" }}>
          <button onClick={() => toggle(slug)} style={{ flex: 1, height: 48, borderRadius: 14, background: has ? card : blue, color: has ? blue : "#fff", fontWeight: 600, fontSize: 17 }}>{has ? L.inLib : L.add}</button>
          <button onClick={() => setView({ t: "read", slug })} style={{ width: 110, height: 48, borderRadius: 14, background: card, color: blue, fontWeight: 600, fontSize: 17 }}>{L.read}</button>
        </div>
        <div style={{ padding: "22px 20px 0", fontSize: 16, lineHeight: 1.4, color: fg }}>{p.summary}</div>
        <div style={{ padding: "20px 20px 0", fontFamily: SERIF, fontSize: 21, fontWeight: 700, color: fg }}>{L.problem}</div>
        <div style={{ padding: "8px 20px 0", fontSize: 15, lineHeight: 1.45, color: sub }}>{p.problem}</div>
        <div style={{ padding: "20px 20px 0", fontFamily: SERIF, fontSize: 21, fontWeight: 700, color: fg }}>{L.tested}</div>
        <div style={{ padding: "8px 20px 0", fontSize: 15, lineHeight: 1.45, color: sub }}>
          {p.tested.map((t) => <div key={t} style={{ marginTop: 6 }}>{t}</div>)}
        </div>
        {p.note && <div style={{ padding: "14px 20px 0", fontSize: 15, lineHeight: 1.45, color: sub }}>{p.note}</div>}
        {p.bugs && p.bugs.length > 0 && (
          <>
            <div style={{ padding: "22px 20px 0", fontFamily: SERIF, fontSize: 21, fontWeight: 700, color: fg }}>{p.bugsTitle}</div>
            <div style={{ padding: "6px 20px 0" }}>
              {p.bugs.map((b) => (
                <div key={b.title} style={{ display: "flex", gap: 10, padding: "10px 0", borderBottom: `0.5px solid ${sep}`, fontSize: 14.5, lineHeight: 1.35, color: fg }}>
                  <span style={{ flexShrink: 0, width: 62, fontSize: 12, fontWeight: 700, color: b.severity === "Critical" || b.severity === "High" ? "#ff453a" : b.severity === "Medium" ? "#ff9f0a" : sub }}>{b.severity}</span>
                  <span>{b.title}</span>
                </div>
              ))}
            </div>
          </>
        )}
        <div style={{ padding: "18px 20px 0", display: "flex", flexWrap: "wrap", gap: 8 }}>
          {p.chips.map((c) => <span key={c} style={{ padding: "5px 12px", borderRadius: 14, background: card, fontSize: 13, color: fg }}>{c}</span>)}
        </div>
        {p.links.length > 0 && (
          <div style={{ padding: "18px 20px 0", display: "flex", flexDirection: "column", gap: 8 }}>
            {p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer" style={{ color: blue, fontSize: 16 }}>{l.label}</a>)}
          </div>
        )}
      </>
    );
  };

  const renderRead = (slug: string) => {
    const p = projects.find((x) => x.slug === slug)!;
    return (
      <>
        {Back({ onClick: () => setView({ t: "book", slug }) })}
        <div style={{ height: 80 }} />
        <Content contentID={slug} contentURL={`markdown/${slug}.md`} ios />
        <div style={{ display: "none" }}>{p.title}</div>
      </>
    );
  };

  const results = q.trim()
    ? projects.filter((p) => (p.title + " " + p.tools.join(" ") + " " + p.chips.join(" ") + " " + (p.bugs || []).map((b) => b.title).join(" ")).toLowerCase().includes(q.trim().toLowerCase()))
    : projects;

  let body: React.ReactNode;
  if (view?.t === "book") body = renderBook(view.slug);
  else if (view?.t === "read") body = renderRead(view.slug);
  else if (view?.t === "list") body = renderList(view.kind);
  else body = tab === "home" ? renderHome() : tab === "library" ? renderLibrary() : renderStore();

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "home", label: L.home, icon: Ico.home },
    { id: "library", label: L.library, icon: Ico.lib },
    { id: "store", label: L.store, icon: Ico.store }
  ];
  const showBar = !view || view.t === "list";
  // iPhone-style push and pop: opening a case study slides in from the right, going back from the left
  const depth = view ? (view.t === "read" ? 2 : 1) : 0;
  const navKey = view ? `${view.t}:${"slug" in view ? view.slug : view.kind}` : `tab:${tab}`;
  const nav = useRef({ key: navKey, depth, dir: "push" as "push" | "pop" });
  if (nav.current.key !== navKey) {
    nav.current = { key: navKey, depth, dir: depth >= nav.current.depth ? "push" : "pop" };
  }

  // iOS 26 tab bar: the active tab sits in a glass pill, and the pill stretches to bridge the two
  // tabs while it moves, then settles on the new one.
  React.useLayoutEffect(() => {
    const pill = pillRef.current, btn = tabRefs.current[tab];
    const bar = pill?.parentElement;
    if (!bar || !pill || !btn) return;
    // offset values, not getBoundingClientRect: the app opens with a zoom animation and the
    // scaled rect would be measured wrong
    const next = { left: btn.offsetLeft, width: btn.offsetWidth };
    const from = pillAt.current;
    pillAt.current = next;
    pill.style.left = `${next.left}px`;
    pill.style.width = `${next.width}px`;
    if (!from || (Math.abs(from.left - next.left) < 0.5 && Math.abs(from.width - next.width) < 0.5)) return;
    const ul = Math.min(from.left, next.left);
    const ur = Math.max(from.left + from.width, next.left + next.width);
    pill.animate(
      [
        { left: `${from.left}px`, width: `${from.width}px`, offset: 0 },
        { left: `${ul}px`, width: `${ur - ul}px`, offset: 0.42 },
        { left: `${next.left}px`, width: `${next.width}px`, offset: 1 }
      ],
      { duration: 380, easing: "cubic-bezier(.32,.72,0,1)" }
    );
  }, [tab, showBar]);

  return (
    <div style={{ position: "relative", height: "100%", overflow: "hidden", background: bg, color: fg, fontFamily: SANS, touchAction: "manipulation", WebkitTapHighlightColor: "transparent" }}>
      <div ref={scroller} className="ios-noscroll" style={{ position: "absolute", top: 0, right: 0, bottom: 0, left: 0, paddingTop: 16, overflowY: "auto", paddingBottom: 150, WebkitOverflowScrolling: "touch" }}>
        <div key={navKey} style={{ animation: `${nav.current.dir === "pop" ? "iosPopIn" : "iosPushIn"} .34s cubic-bezier(.32,.72,0,1) both` }}>{body}</div>
      </div>
      {menu && <div onClick={() => setMenu("")} style={{ position: "absolute", top: 0, right: 0, bottom: 0, left: 0, zIndex: 28 }} />}
      {showBar && (
        <div style={{ position: "absolute", left: 16, right: 16, bottom: "calc(env(safe-area-inset-bottom) + 26px)", display: "flex", gap: 10, zIndex: 25 }}>
          <Glass dark={dark} className="rounded-full" style={{ flex: 1, height: 60, display: "flex", padding: 4, gap: 0, position: "relative" }}>
            <div
              ref={pillRef}
              aria-hidden="true"
              style={{
                position: "absolute", top: 4, bottom: 4, left: 0, width: 0, borderRadius: 26, zIndex: 0,
                background: dark ? "linear-gradient(rgba(255,255,255,.26), rgba(255,255,255,.11))" : "rgba(255,255,255,.92)",
                boxShadow: dark
                  ? "inset 0 0 0 .5px rgba(255,255,255,.36), inset 0 1px 0 rgba(255,255,255,.5), 0 2px 10px rgba(0,0,0,.28)"
                  : "inset 0 0 0 .5px rgba(0,0,0,.06), 0 1px 4px rgba(0,0,0,.12)",
                transition: "background .25s"
              }}
            />
            {tabs.map((t) => {
              const on = tab === t.id;
              return (
                <button
                  key={t.id}
                  ref={(el) => { tabRefs.current[t.id] = el; }}
                  onClick={() => { setTab(t.id); setView(null); setMenu(""); }}
                  aria-label={t.label}
                  aria-current={on ? "page" : undefined}
                  style={{ position: "relative", zIndex: 2, flex: on ? 1.25 : 1, borderRadius: 26, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 1, background: "transparent", color: on ? (dark ? "#fff" : "#000") : dark ? "rgba(235,235,245,.66)" : "rgba(60,60,67,.62)", fontSize: 11, fontWeight: 600, transition: "color .2s ease" }}
                >
                  {t.icon}<span>{t.label}</span>
                </button>
              );
            })}
          </Glass>
          <Glass dark={dark} className="rounded-full" style={{ width: 60, height: 60 }} onClick={() => setSearching(true)} label={L.search}>{Ico.search}</Glass>
        </div>
      )}
      {searching && (
        <div style={{ position: "absolute", inset: 0, zIndex: 40, background: dark ? "rgba(0,0,0,.94)" : "rgba(255,255,255,.95)", paddingTop: 44, animation: "appIn .18s ease-out" }}>
          <div style={{ display: "flex", gap: 10, padding: "0 16px", alignItems: "center" }}>
            <Glass dark={dark} className="rounded-full" style={{ flex: 1, height: 48, display: "flex", alignItems: "center", gap: 8, padding: "0 16px" }}>
              {Ico.search}
              <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder={L.placeholder} style={{ flex: 1, minWidth: 0, background: "transparent", outline: "none", fontSize: 16, color: fg }} />
            </Glass>
            <button onClick={() => { setSearching(false); setQ(""); }} style={{ color: blue, fontSize: 17 }}>{L.cancel}</button>
          </div>
          <div style={{ padding: "14px 20px", overflowY: "auto", maxHeight: "calc(100% - 100px)" }}>
            {results.length === 0 && <div style={{ textAlign: "center", color: sub, marginTop: 40 }}>{L.noResults}</div>}
            {results.map((p) => (
              <button key={p.slug} onClick={() => { setSearching(false); setQ(""); open(p.slug); }} style={{ display: "flex", gap: 14, width: "100%", textAlign: "left", padding: "10px 0", color: fg }}>
                <Cover p={p} w={52} />
                <div style={{ alignSelf: "center" }}><div style={{ fontFamily: SERIF, fontSize: 17, fontWeight: 700 }}>{p.title}</div><div style={{ fontSize: 13, color: sub }}>{p.kind}</div></div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
