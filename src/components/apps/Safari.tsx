import React, { useEffect, useState } from "react";
import { isPhoneViewport } from "~/utils/phone";
import { websites, wallpapers } from "~/configs";
import { checkURL } from "~/utils";
import type { SiteSectionData, SiteData } from "~/types";
import { projects } from "~/data/content";
import { session } from "~/stores/session";
import { SafariStart, SafariBlocked } from "~/components/portfolio/SafariPhone";
import { SF } from "~/configs/safariText";

const sevStyle: Record<string, string> = {
  Critical: "bg-red-100 text-red-700",
  High: "bg-orange-100 text-orange-700",
  Medium: "bg-amber-100 text-amber-700",
  Low: "bg-sky-100 text-sky-700"
};
const heroGrad: Record<string, string> = {
  "vendure-testing": "linear-gradient(135deg,#0f766e,#14b8a6)",
  mosdev: "linear-gradient(135deg,#4338ca,#818cf8)",
  "again-please": "linear-gradient(135deg,#15803d,#4ade80)",
  "coffee-nation": "linear-gradient(135deg,#78350f,#d97706)"
};

const CasePage = ({ slug }: { slug: string }) => {
  const p = projects.find((x) => x.slug === slug);
  if (!p) return <div className="w-full safari-content flex-center bg-white text-zinc-500">Page not found</div>;
  const font = { fontFamily: "-apple-system, 'SF Pro Text', 'Helvetica Neue', Arial, sans-serif" };
  return (
    <div className="w-full safari-content overflow-y-scroll bg-zinc-50 text-zinc-900" style={font}>
      <div className="px-8 py-10 text-white" style={{ background: heroGrad[slug] || "linear-gradient(135deg,#1e293b,#475569)" }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-xs uppercase tracking-widest opacity-80">{p.kind}</div>
          <h1 className="mt-2 text-4xl font-bold leading-tight">{p.title}</h1>
          <p className="mt-3 text-lg opacity-90 max-w-xl">{p.summary}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {p.chips.map((c) => (
              <span key={c} className="px-3 py-1 rounded-full bg-white/20 text-xs font-medium backdrop-blur">{c}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-8 py-8 space-y-10">
        <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${Math.min(p.stats.length, 4)}, minmax(0,1fr))` }}>
          {p.stats.map((s) => (
            <div key={s.label} className="rounded-2xl bg-white p-4 shadow-sm border border-zinc-200 -mt-14">
              <div className="text-3xl font-bold">{s.value}</div>
              <div className="mt-1 text-xs text-zinc-500 leading-snug">{s.label}</div>
            </div>
          ))}
        </div>
        <section>
          <h2 className="text-xl font-semibold">The problem</h2>
          <p className="mt-2 text-zinc-600 leading-relaxed">{p.problem}</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">What I tested</h2>
          <ul className="mt-3 space-y-2">
            {p.tested.map((t) => (
              <li key={t} className="flex gap-3 rounded-xl bg-white border border-zinc-200 p-3 text-sm text-zinc-700">
                <span className="mt-1.5 size-2 shrink-0 rounded-full bg-emerald-500" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Tools</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {p.tools.map((t) => (
              <span key={t} className="px-3 py-1 rounded-full bg-zinc-900 text-white text-xs">{t}</span>
            ))}
          </div>
          {p.note && <p className="mt-4 text-sm text-zinc-600 leading-relaxed">{p.note}</p>}
        </section>
        {p.bugs && p.bugs.length > 0 && (
          <section>
            <h2 className="text-xl font-semibold">{p.bugsTitle || "Bugs found"}</h2>
            <div className="mt-3 space-y-2">
              {p.bugs.map((b) => (
                <div key={b.title} className="rounded-xl bg-white border border-zinc-200 p-3 flex gap-3 items-start">
                  <span className={`shrink-0 px-2 py-0.5 rounded-md text-xs font-semibold ${sevStyle[b.severity]}`}>{b.severity}</span>
                  <div>
                    <div className="text-sm font-medium">{b.title}</div>
                    {b.detail && <div className="mt-0.5 text-xs text-zinc-500">{b.detail}</div>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
        {p.links.length > 0 && (
          <section className="flex flex-wrap gap-3 pb-6">
            {p.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-full bg-blue-600 text-white text-sm font-medium">{l.label}</a>
            ))}
          </section>
        )}
      </div>
    </div>
  );
};

const SearchPage = ({ q }: { q: string }) => {
  const [items, setItems] = useState<{ title: string; snippet: string; url: string }[] | null>(null);
  useEffect(() => {
    setItems(null);
    fetch(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(q)}&format=json&origin=*&srlimit=10`)
      .then((r) => r.json())
      .then((d) =>
        setItems(
          d.query.search.map((x: any) => ({
            title: x.title,
            snippet: x.snippet.replace(/<[^>]+>/g, ""),
            url: `https://en.wikipedia.org/wiki/${encodeURIComponent(x.title.replace(/ /g, "_"))}`
          }))
        )
      )
      .catch(() => setItems([]));
  }, [q]);
  return (
    <div className="w-full safari-content overflow-y-scroll bg-white text-black">
      <div className="max-w-2xl mx-auto px-6 py-6">
        <div className="text-sm text-zinc-500 mb-4">Results for "{q}"</div>
        {items === null && <div className="text-zinc-400">Searching...</div>}
        {items && items.length === 0 && <div className="text-zinc-500">No results.</div>}
        {items?.map((it) => (
          <div key={it.url} className="mb-5">
            <a href={it.url} target="_blank" rel="noreferrer" className="text-blue-700 text-lg" style={{ cursor: "default" }}>{it.title}</a>
            <div className="text-xs text-green-700">{it.url}</div>
            <div className="text-sm text-zinc-700">{it.snippet}</div>
          </div>
        ))}
        <a href={`https://www.google.com/search?q=${encodeURIComponent(q)}`} target="_blank" rel="noreferrer" className="text-sm text-blue-700">Search Google for "{q}"</a>
      </div>
    </div>
  );
};

interface SafariState {
  goURL: string;
  currentURL: string;
}

interface SafariProps {
  width?: number;
}

interface NavProps {
  width: number;
  setGoURL: (url: string) => void;
}

interface NavSectionProps extends NavProps {
  section: SiteSectionData;
}

const NavSection = ({ width, section, setGoURL }: NavSectionProps) => {
  const grid = width < 640 ? "grid-cols-4" : "grid-cols-9";

  return (
    <div className="mx-auto w-full max-w-screen-md" p="t-8 x-4">
      <div className="font-medium ml-2" text="xl sm:2xl">
        {section.title}
      </div>
      <div className={`mt-3 grid grid-flow-row ${grid}`}>
        {section.sites.map((site: SiteData) => (
          <div key={`safari-nav-${site.id}`} className="h-28 flex flex-col">
            <div className="size-16 mx-auto ">
              {site.img ? (
                <img
                  src={site.img}
                  alt={site.title}
                  title={site.title}
                  className="size-full object-contain"
                  style={{ filter: "drop-shadow(0 3px 4px rgba(0,0,0,.3))" }}
                  draggable={false}
                  onClick={
                    site.inner ? () => setGoURL(site.link) : () => window.open(site.link)
                  }
                />
              ) : (
                <div
                  className="size-full flex-center cursor-default text-black"
                  onClick={
                    site.inner ? () => setGoURL(site.link) : () => window.open(site.link)
                  }
                >
                  <span text-lg className="text-center leading-tight px-1 break-words">{site.title}</span>
                </div>
              )}
            </div>
            <span m="t-2 x-auto" text-sm className="w-20 text-center leading-tight">
              {site.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const numTracker = Math.floor(Math.random() * 99 + 1);

const NavPage = ({ width, setGoURL }: NavProps) => {
  const dark = useStore((state) => state.dark);

  const grid = width < 640 ? "grid-cols-4" : "grid-cols-8";
  const span = width < 640 ? "col-span-3" : "col-span-7";

  return (
    <div
      className="w-full safari-content overflow-y-scroll bg-center bg-cover text-c-black"
      style={{
        backgroundImage: `url(${dark ? (isPhoneViewport() ? wallpapers.nightPhone : wallpapers.night) : (isPhoneViewport() ? wallpapers.dayPhone : wallpapers.day)})`
      }}
    >
      <div className="w-full min-h-full pt-8 bg-c-100/80 backdrop-blur-2xl">
        {/* Favorites */}
        <NavSection section={websites.favorites} setGoURL={setGoURL} width={width} />

        {/* Frequently Visited */}
        <NavSection section={websites.freq} setGoURL={setGoURL} width={width} />

        {/* Privacy Report */}
        <div className="mx-auto w-full max-w-screen-md" p="t-8 x-4 b-16">
          <div font="medium" text="xl sm:2xl">
            Privacy Report
          </div>
          <div
            className={`h-16 w-full mt-4 grid ${grid} shadow-md rounded-xl text-sm`}
            bg="gray-50/70 dark:gray-600/50"
          >
            <div className="col-start-1 col-span-1 flex-center space-x-2">
              <span className="i-fa-solid:shield-alt text-2xl" />
              <span className="text-xl">{numTracker}</span>
            </div>
            <div className={`col-start-2 ${span} hstack px-2`}>
              In the last seven days, Safari has prevented {numTracker} trackers from
              profiling you.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const NoInternetPage = () => {
  const dark = useStore((state) => state.dark);

  return (
    <div
      className="w-full safari-content bg-blue-50 overflow-y-scroll bg-center bg-cover"
      style={{
        backgroundImage: `url(${dark ? (isPhoneViewport() ? wallpapers.nightPhone : wallpapers.night) : (isPhoneViewport() ? wallpapers.dayPhone : wallpapers.day)})`
      }}
    >
      <div className="w-full h-full pb-10 backdrop-blur-2xl flex-center text-c-600 bg-c-100/80">
        <div className="text-center">
          <div className="text-2xl font-bold">You Are Not Connected to the Internet</div>
          <div className="pt-4 text-sm">
            This page can't be displayed because your computer is currently offline.
          </div>
        </div>
      </div>
    </div>
  );
};

const Safari = ({ width }: SafariProps) => {
  const wifi = useStore((state) => state.wifi);
  const dark = useStore((state) => state.dark);
  const [state, setState] = useState<SafariState>({
    goURL: "",
    currentURL: ""
  });

  const setGoURL = (url: string) => {
    if (url.startsWith("blocked://")) {
      setState({ goURL: url, currentURL: url.slice(10) });
      return;
    }
    if (url.startsWith("karim://")) {
      setState({ goURL: url, currentURL: "karim-selim.vercel.app/" + url.slice(8) });
      return;
    }
    url = url.trim();
    const alias = /^(google|youtube|github|linkedin|facebook|twitter|instagram|reddit|wikipedia|amazon)$/i;
    if (alias.test(url)) url = url.toLowerCase() + ".com";
    const isValid = !/\s/.test(url) && (checkURL(url) || /^localhost(:\d+)?/.test(url));

    if (isValid) {
      if (url.substring(0, 7) !== "http://" && url.substring(0, 8) !== "https://")
        url = `https://${url}`;
    } else if (url !== "") {
      setState({ goURL: "search://" + url, currentURL: url });
      return;
    }

    const blocked = /^https?:\/\/([a-z0-9-]+\.)*(google\.[a-z.]+|youtube\.com|youtu\.be|github\.com|linkedin\.com|facebook\.com|instagram\.com|twitter\.com|x\.com|reddit\.com|amazon\.com|bing\.com)(\/|$|\?|#)/i;
    if (url !== "" && blocked.test(url)) {
      window.open(url, "_blank", "noopener");
      setState({ goURL: "blocked://" + url, currentURL: url });
      return;
    }
    setState({
      goURL: url,
      currentURL: url
    });
  };

  useEffect(() => {
    if (session.pendingSafari) { setGoURL(session.pendingSafari); session.pendingSafari = ""; }
    const on = (e: Event) => { setGoURL((e as CustomEvent).detail); session.pendingSafari = ""; };
    window.addEventListener("safari-go", on);
    return () => window.removeEventListener("safari-go", on);
  }, []);
  // real back/forward history
  const hist = useRef<{ stack: string[]; idx: number }>({ stack: [""], idx: 0 });
  const fromHist = useRef(false);
  useEffect(() => {
    if (fromHist.current) { fromHist.current = false; return; }
    const hh = hist.current;
    if (hh.stack[hh.idx] === state.goURL) return;
    hh.stack = hh.stack.slice(0, hh.idx + 1);
    hh.stack.push(state.goURL);
    hh.idx = hh.stack.length - 1;
  }, [state.goURL]);
  const goBack = () => {
    const hh = hist.current;
    if (hh.idx <= 0) return;
    hh.idx--;
    fromHist.current = true;
    setGoURL(hh.stack[hh.idx]);
  };
  const goFwd = () => {
    const hh = hist.current;
    if (hh.idx >= hh.stack.length - 1) return;
    hh.idx++;
    fromHist.current = true;
    setGoURL(hh.stack[hh.idx]);
  };
  const canBack = hist.current.idx > 0;
  const canFwd = hist.current.idx < hist.current.stack.length - 1;

  const [toast, setToast] = useState("");
  const [menu, setMenu] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const phoneRef = useRef<{ menu: boolean; canBack: boolean; goBack: () => void }>({ menu: false, canBack: false, goBack: () => {} });
  useEffect(() => {
    const onBack = (e: Event) => {
      const r = phoneRef.current;
      if (r.menu) { (e as CustomEvent).detail.handled = true; setMenu(false); } else if (r.canBack) { (e as CustomEvent).detail.handled = true; r.goBack(); }
    };
    window.addEventListener("phone-back", onBack);
    return () => window.removeEventListener("phone-back", onBack);
  }, []);
  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(""), 1600); };
  const pageURL = () => {
    const u = state.currentURL || "karim-selim.vercel.app";
    return /^https?:\/\//.test(u) ? u : "https://" + u;
  };
  const copyLink = async () => {
    try { await navigator.clipboard.writeText(pageURL()); flash("Link copied"); } catch { flash("Copy failed"); }
  };
  const shareLink = async () => {
    if ((navigator as any).share) {
      try { await (navigator as any).share({ title: "Karim Selim", url: pageURL() }); return; } catch { return; }
    }
    copyLink();
  };

  const pressURL = (e: React.KeyboardEvent) => {
    const keyCode = e.key;
    if (keyCode === "Enter") setGoURL((e.target as HTMLInputElement).value);
  };

  const grid = (width as number) < 640 ? "grid-cols-[auto_1fr]" : "grid-cols-3";
  const narrowBar = (width as number) < 640;
  const hideLast = (width as number) < 640 ? "hidden" : "flex";

  if (isPhoneViewport()) {
    const blue = dark ? "#0a84ff" : "#007aff";
    const gl = `g26 g26-s ${dark ? "g26-dark" : "g26-light"}`;
    const fg = dark ? "#fff" : "#000";
    const dim = dark ? "rgba(235,235,245,.3)" : "rgba(60,60,67,.3)";
    const isBlocked = state.goURL.startsWith("blocked://");
    const isStart = state.goURL === "";
    const hostOf = (u: string) => u.replace(/^https?:\/\//, "").replace(/^www\./, "").split("/")[0];
    const shown = focused ? state.currentURL : state.goURL === "" ? "" : state.goURL.startsWith("karim://") ? "karim-selim" : hostOf(state.currentURL);
    const reload = () => { if (state.goURL === "" || isBlocked) return; setReloadKey((k) => k + 1); };
    const stRef = { menu, canBack };
    phoneRef.current = { ...stRef, goBack };
    return (
      <div className="w-full h-full relative safari-phone" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', Helvetica, Arial, sans-serif", background: dark ? "#1c1c1e" : "#f2f2f7", overflow: "hidden", WebkitTapHighlightColor: "transparent" }}>
        {toast && (
          <div className="absolute z-40 top-5 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-lg bg-black/75 text-white text-xs">{toast}</div>
        )}
        <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, left: 0 }}>
          {wifi ? (
            state.goURL === "" ? (
              <SafariStart go={setGoURL} dark={dark} trackers={numTracker} onCustomize={() => flash("Not available in this demo")} />
            ) : isBlocked ? (
              <SafariBlocked url={state.goURL.slice(10)} dark={dark} />
            ) : state.goURL.startsWith("search://") ? (
              <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, left: 0, overflowY: "auto", paddingBottom: 110 }}><SearchPage q={state.goURL.slice(9)} /></div>
            ) : state.goURL.startsWith("karim://") ? (
              <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, left: 0, overflowY: "auto", paddingBottom: 110 }}><CasePage slug={state.goURL.split("/").pop() as string} /></div>
            ) : (
              <iframe key={reloadKey} title={"Safari clone browser"} src={state.goURL} style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: 0, background: "#fff" }} />
            )
          ) : (
            <NoInternetPage />
          )}
        </div>

        {menu && <div onClick={() => setMenu(false)} style={{ position: "absolute", top: 0, right: 0, bottom: 0, left: 0, zIndex: 28 }} />}
        {menu && (
          <div className={`${gl} gpop`} style={{ position: "absolute", right: 14, bottom: 96, width: 230, borderRadius: 22, padding: "6px 0", zIndex: 30, color: fg, background: dark ? "rgba(44,44,48,.92)" : "rgba(250,250,252,.92)" }}>
            {[[SF.share, () => { setMenu(false); shareLink(); }], [SF.copy, () => { setMenu(false); copyLink(); }], [SF.openExt, () => { setMenu(false); window.open(pageURL(), "_blank", "noopener"); }], [SF.startPage, () => { setMenu(false); setGoURL(""); }]].map(([l, f]) => (
              <button key={l as string} onClick={f as () => void} style={{ width: "100%", textAlign: "left", padding: "12px 18px", fontSize: 16, color: fg }}>{l as string}</button>
            ))}
          </div>
        )}

        <div style={{ position: "absolute", left: 12, right: 12, bottom: 24, display: "flex", gap: 8, alignItems: "center", zIndex: 25 }}>
          <div className={`${gl} rounded-full`} style={{ display: "flex", height: 52, padding: "0 4px", flexShrink: 0, width: canFwd ? undefined : 52, justifyContent: "center" }}>
            <button aria-label={SF.back} onClick={goBack} style={{ width: 40, display: "flex", alignItems: "center", justifyContent: "center", color: canBack ? fg : dim }}>
              <svg width="12" height="20" viewBox="0 0 12 20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2L2 10l8 8" /></svg>
            </button>
            {canFwd && <button aria-label={SF.forward} onClick={goFwd} style={{ width: 40, display: "flex", alignItems: "center", justifyContent: "center", color: fg }}>
              <svg width="12" height="20" viewBox="0 0 12 20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M2 2l8 8-8 8" /></svg>
            </button>}
          </div>
          <div className={`${gl} rounded-full`} style={{ flex: 1, minWidth: 0, height: 52, display: "flex", alignItems: "center", padding: "0 12px", gap: 8, color: fg }}>
            {isStart || focused ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5L21 21" /></svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M3 9h18M8 14h8" /></svg>
            )}
            <input
              type="text"
              value={shown}
              onFocus={(e) => { setFocused(true); e.target.select(); }}
              onBlur={() => setFocused(false)}
              onChange={(e) => setState({ ...state, currentURL: e.target.value })}
              onKeyDown={(e) => { pressURL(e); if (e.key === "Enter") (e.target as HTMLInputElement).blur(); }}
              style={{ flex: 1, minWidth: 0, background: "transparent", outline: "none", textAlign: focused || isStart ? "left" : "center", fontSize: 16, color: fg }}
              placeholder={SF.placeholder}
              autoCapitalize="none"
              autoCorrect="off"
            />
            {isStart || focused ? (
              <span aria-label={SF.mic} style={{ display: "flex", color: dim === fg ? fg : (dark ? "rgba(235,235,245,.6)" : "rgba(60,60,67,.6)") }}>
                <svg width="18" height="22" viewBox="0 0 18 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="5.500" y="1.500" width="7" height="13" rx="3.500" /><path d="M2 11a7 7 0 0 0 14 0M9 18v4" /></svg>
              </span>
            ) : (
              <button aria-label={SF.reload} onClick={reload} style={{ display: "flex", color: fg, opacity: isBlocked ? 0.3 : 1 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12a8 8 0 1 1-2.6-5.9" /><path d="M20 4v5h-5" /></svg>
              </button>
            )}
          </div>
          <button aria-label={SF.more} onClick={() => setMenu((m) => !m)} className={`${gl} rounded-full`} style={{ width: 52, height: 52, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", color: fg }}>
            <svg width="22" height="22" viewBox="0 0 20 20" fill="currentColor"><circle cx="3.5" cy="10" r="1.8" /><circle cx="10" cy="10" r="1.8" /><circle cx="16.5" cy="10" r="1.8" /></svg>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative">
      {/* browser topbar */}
      <div className={`h-10 grid ${grid} items-center bg-c-white`}>
        <div className="flex px-2">
          <button
            className={`safari-btn w-7 ${canBack ? "text-c-700" : "text-c-400"}`}
            onClick={goBack}
          >
            <span className="i-jam:chevron-left text-xl" />
          </button>
          <button
            className={`safari-btn w-7 ${canFwd ? "text-c-700" : "text-c-400"}`}
            onClick={goFwd}
          >
            <span className="i-jam:chevron-right text-xl" />
          </button>
          {!narrowBar && (
            <button className="safari-btn w-9 ml-3 text-c-700">
              <span className="i-bi:layout-sidebar text-sm" />
            </button>
          )}
        </div>
        <div className="hstack space-x-2 px-2 min-w-0">
          <button className={`safari-btn w-9 ${narrowBar ? "" : "-ml-10"} text-c-400`}>
            <span className="i-fa-solid:shield-alt text-sm" />
          </button>
          <input
            type="text"
            value={state.currentURL}
            onChange={(e) => setState({ ...state, currentURL: e.target.value })}
            onKeyDown={pressURL}
            className="h-6 w-full min-w-0 p-2 rounded font-normal no-outline text-sm text-center text-c-500 bg-c-200"
            border="2 transparent focus:blue-400 dark:focus:blue-500"
            placeholder="Search or enter website name"
          />
        </div>
        <div className={`${hideLast} justify-end space-x-2 px-2`}>
          <button className="safari-btn w-9 text-c-700" onClick={shareLink} title="Share">
            <span className="i-ion:share-outline" />
          </button>
          <button className="safari-btn w-9 text-c-700" onClick={copyLink} title="Copy link">
            <span className="i-ion:copy-outline" />
          </button>
        </div>
      </div>

      {toast && (
        <div className="absolute z-20 top-12 right-3 px-3 py-1.5 rounded-lg bg-black/75 text-white text-xs">{toast}</div>
      )}
      {/* browser content */}
      {wifi ? (
        state.goURL === "" ? (
          <NavPage setGoURL={setGoURL} width={width as number} />
        ) : state.goURL.startsWith("blocked://") ? (
          <div className="w-full safari-content flex-center bg-white text-black">
            <div className="text-center max-w-sm px-6">
              <div className="text-xl font-semibold">This site can't open inside the browser</div>
              <div className="mt-2 text-sm text-zinc-500">{state.goURL.slice(10).replace(/^https?:\/\//, "").split("/")[0]} doesn't allow itself to be shown in a frame. It was opened in a separate window.</div>
              <button className="mt-4 px-4 py-1.5 rounded-md bg-blue-600 text-white text-sm" onClick={() => window.open(state.goURL.slice(10), "_blank", "noopener")}>Open in your browser</button>
            </div>
          </div>
        ) : state.goURL.startsWith("search://") ? (
          <SearchPage q={state.goURL.slice(9)} />
        ) : state.goURL.startsWith("karim://") ? (
          <CasePage slug={state.goURL.split("/").pop() as string} />
        ) : (
          <div className="relative w-full safari-content">
            <iframe
              title={"Safari clone browser"}
              src={state.goURL}
              className="w-full h-full bg-white"
            />
            <button className="absolute bottom-3 right-3 px-3 py-1 rounded-md bg-black/70 text-white text-xs" onClick={() => window.open(state.goURL, "_blank", "noopener")}>Open in your browser</button>
          </div>
        )
      ) : (
        <NoInternetPage />
      )}
    </div>
  );
};

export default Safari;
