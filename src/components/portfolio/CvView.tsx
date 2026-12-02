import { useEffect, useRef, useState } from "react";
import { CV, CV_LINES } from "~/configs/cvText";

const PDF = "cv/Karim_Selim_QA_Resume.pdf";
const PNG = "cv/Karim_Selim_QA_Resume.png";
const SANS = "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', Helvetica, Arial, sans-serif";
const ST = { fill: "none", stroke: "currentColor", strokeWidth: 1.9, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

const I = {
  back: <svg width="22" height="22" viewBox="0 0 24 24" {...ST} strokeWidth={2.6}><path d="M15 5l-7 7 7 7" /></svg>,
  more: <svg width="22" height="22" viewBox="0 0 20 20" fill="currentColor"><circle cx="3.5" cy="10" r="1.8" /><circle cx="10" cy="10" r="1.8" /><circle cx="16.5" cy="10" r="1.8" /></svg>,
  chev: <svg width="13" height="13" viewBox="0 0 24 24" {...ST} strokeWidth={3}><path d="M6 9l6 6 6-6" /></svg>,
  markup: <svg width="30" height="30" viewBox="0 0 30 30" {...ST}><circle cx="15" cy="15" r="11.5" /><path d="M10.5 19.5l1-3.4 6.2-6.2 2.4 2.4-6.2 6.2z" /><path d="M10.5 19.5h6.5" /></svg>,
  sign: <svg width="32" height="30" viewBox="0 0 32 30" {...ST}><rect x="3" y="9" width="23" height="14" rx="3.5" /><path d="M7 14h1M11 14h1M15 14h1M19 14h1M8 18.2h10" /><path d="M23 6.5l3.2 3.2-6 6-3.9.7.7-3.9z" /></svg>,
  crop: <svg width="30" height="30" viewBox="0 0 30 30" {...ST} strokeDasharray="3.2 3.6"><rect x="4" y="6" width="22" height="18" rx="4" /></svg>,
  info: <svg width="26" height="30" viewBox="0 0 26 30" fill="currentColor"><circle cx="13" cy="6" r="2.5" /><path d="M9 12h6.5v11H18v3H8v-3h2.5v-8H9z" /></svg>,
  share: <svg width="26" height="30" viewBox="0 0 26 30" {...ST} strokeWidth={2.2}><path d="M13 19V4M8.5 8.5L13 4l4.5 4.5M7 12H5v14h16V12h-2" /></svg>,
  search: <svg width="28" height="28" viewBox="0 0 28 28" {...ST} strokeWidth={2.4}><circle cx="12.5" cy="12.5" r="8" /><path d="M18.5 18.5l7 7" /></svg>
};

export default function CvView() {
  const dark = useStore((st) => st.dark);
  const [menu, setMenu] = useState("");
  const [sheet, setSheet] = useState(false);
  const [find, setFind] = useState(false);
  const [q, setQ] = useState("");
  const [mark, setMark] = useState(false);
  const [toast, setToast] = useState("");
  const [zoom, setZoom] = useState(false);
  const last = useRef(0);
  const cv = useRef<HTMLCanvasElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const draw = useRef<{ x: number; y: number } | null>(null);

  const fg = dark ? "#fff" : "#000";
  const sub = dark ? "rgba(235,235,245,.6)" : "rgba(60,60,67,.6)";
  const gl = `g26 g26-s ${dark ? "g26-dark" : "g26-light"}`;
  const flash = (m: string) => { setToast(m); window.setTimeout(() => setToast(""), 1800); };
  const goHome = () => window.dispatchEvent(new CustomEvent("phone-home"));

  const state = useRef({ menu, sheet, find });
  state.current = { menu, sheet, find };
  useEffect(() => {
    const onBack = (e: Event) => {
      const s = state.current;
      const d = (e as CustomEvent).detail;
      if (s.menu) { d.handled = true; setMenu(""); } else if (s.sheet) { d.handled = true; setSheet(false); } else if (s.find) { d.handled = true; setFind(false); }
    };
    window.addEventListener("phone-back", onBack);
    return () => window.removeEventListener("phone-back", onBack);
  }, []);

  const fileUrl = () => new URL(PDF, window.location.href).href;
  const getFile = async () => {
    const blob = await (await fetch(fileUrl())).blob();
    return { blob, file: new File([blob], "Karim_Selim_QA_Resume.pdf", { type: "application/pdf" }) };
  };
  const share = async () => {
    setMenu("");
    try {
      const nav = navigator as any;
      const { file } = await getFile();
      if (nav.canShare && nav.canShare({ files: [file] })) await nav.share({ files: [file], title: "Karim Selim - CV" });
      else if (nav.share) await nav.share({ title: "Karim Selim - CV", url: fileUrl() });
      else { await navigator.clipboard.writeText(fileUrl()); flash(CV.copied); }
    } catch { /* cancelled */ }
  };
  const save = async () => {
    setMenu("");
    try {
      const { blob } = await getFile();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "Karim_Selim_QA_Resume.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch { /* offline */ }
  };
  const copy = async () => { setMenu(""); try { await navigator.clipboard.writeText(fileUrl()); flash(CV.copied); } catch { flash(fileUrl()); } };
  const openOrig = () => { setMenu(""); window.open(fileUrl(), "_blank", "noopener"); };

  const tap = () => { if (mark) return; const n = Date.now(); if (n - last.current < 320) setZoom((z) => !z); last.current = n; };
  const pos = (e: React.PointerEvent) => { const r = cv.current!.getBoundingClientRect(); return { x: ((e.clientX - r.left) / r.width) * cv.current!.width, y: ((e.clientY - r.top) / r.height) * cv.current!.height }; };
  const down = (e: React.PointerEvent) => { if (!mark) return; draw.current = pos(e); (e.target as Element).setPointerCapture?.(e.pointerId); };
  const move = (e: React.PointerEvent) => {
    if (!mark || !draw.current) return;
    const c = cv.current!.getContext("2d")!;
    const p = pos(e);
    c.strokeStyle = "#ff3b30"; c.lineWidth = 5; c.lineCap = "round"; c.beginPath(); c.moveTo(draw.current.x, draw.current.y); c.lineTo(p.x, p.y); c.stroke();
    draw.current = p;
  };
  const up = () => { draw.current = null; };
  const toggleMark = () => { setMark((m) => { if (m) { cv.current?.getContext("2d")?.clearRect(0, 0, cv.current.width, cv.current.height); flash(CV.markOff); } else flash(CV.markOn); return !m; }); };

  const results = q.trim() ? CV_LINES.filter((l) => l.toLowerCase().includes(q.trim().toLowerCase())) : [];
  const hl = (l: string) => {
    const i = l.toLowerCase().indexOf(q.trim().toLowerCase());
    if (i < 0) return l;
    return <>{l.slice(0, i)}<mark style={{ background: "#ffd60a", color: "#000", borderRadius: 3 }}>{l.slice(i, i + q.trim().length)}</mark>{l.slice(i + q.trim().length)}</>;
  };

  const rnd = "rounded-full flex items-center justify-center";
  const round = (label: string, icon: React.ReactNode, fn: () => void, on?: boolean) => (
    <button aria-label={label} onClick={fn} className={`${gl} ${rnd}`} style={{ width: 46, height: 46, color: on ? "#0a84ff" : fg }}>{icon}</button>
  );
  const tool = (label: string, icon: React.ReactNode, fn: () => void, on?: boolean) => (
    <button aria-label={label} onClick={fn} className="flex items-center justify-center" style={{ width: 54, height: 50, color: on ? "#0a84ff" : fg }}>{icon}</button>
  );
  const row = (label: string, fn: () => void) => (
    <button key={label} onClick={fn} style={{ width: "100%", textAlign: "left", padding: "12px 18px", fontSize: 16, color: fg }}>{label}</button>
  );

  return (
    <div style={{ position: "relative", height: "100%", overflow: "hidden", background: dark ? "#000" : "#e9e9ee", color: fg, fontFamily: SANS, touchAction: "manipulation", WebkitTapHighlightColor: "transparent" }}>
      <div onClick={tap} className="ios-noscroll" style={{ position: "absolute", top: 0, right: 0, bottom: 0, left: 0, overflow: "auto", touchAction: mark ? "none" : "pan-x pan-y", WebkitOverflowScrolling: "touch" }}>
        <div style={{ minHeight: "100%", display: "flex", alignItems: "center", paddingTop: 70, paddingBottom: 90, boxSizing: "border-box" }}>
          <div style={{ position: "relative", width: zoom ? "170%" : "100%", flexShrink: 0, boxShadow: dark ? "none" : "0 2px 16px rgba(0,0,0,.18)" }}>
            <img ref={img} src={PNG} alt="Karim Selim CV" draggable={false} style={{ display: "block", width: "100%", height: "auto", background: "#fff" }} />
            <canvas ref={cv} width={1000} height={1426} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: mark ? "auto" : "none", touchAction: "none" }} />
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", top: 18, left: 16, right: 16, display: "flex", alignItems: "center", gap: 10, zIndex: 10 }}>
        {round("Back", I.back, goHome)}
        <button aria-label={CV.info} onClick={() => setSheet(true)} className={`${gl} ${rnd}`} style={{ flex: 1, minWidth: 0, height: 46, gap: 5, padding: "0 10px", fontSize: 14.5, fontWeight: 600, letterSpacing: -0.2, color: fg }}>
          <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{CV.name}</span>{I.chev}
        </button>
        {round("More", I.more, () => setMenu(menu ? "" : "more"))}
      </div>

      {menu && <div onClick={() => setMenu("")} style={{ position: "absolute", top: 0, right: 0, bottom: 0, left: 0, zIndex: 28 }} />}
      {menu === "more" && (
        <div className={`${gl} gpop`} style={{ position: "absolute", top: 72, right: 16, width: 236, borderRadius: 22, padding: "6px 0", zIndex: 30, background: dark ? "rgba(44,44,48,.92)" : "rgba(250,250,252,.9)" }}>
          {row(CV.dl, save)}
          {row(CV.share, share)}
          {row(CV.copy, copy)}
          {row(CV.open, openOrig)}
          {mark && row(CV.clear, () => { setMenu(""); toggleMark(); })}
        </div>
      )}

      {!find && (
        <div style={{ position: "absolute", left: 16, right: 16, bottom: 26, display: "flex", justifyContent: "space-between", zIndex: 10 }}>
          <div className={`${gl} ${rnd}`} style={{ height: 58, padding: "0 6px" }}>
            {tool("Markup", I.markup, toggleMark, mark)}
            {tool("Sign", I.sign, () => flash(CV.soon))}
            {tool("Crop", I.crop, () => flash(CV.soon))}
          </div>
          <div className={`${gl} ${rnd}`} style={{ height: 58, padding: "0 6px" }}>
            {tool(CV.info, I.info, () => setSheet(true))}
            {tool(CV.share, I.share, share)}
            {tool(CV.search, I.search, () => setFind(true))}
          </div>
        </div>
      )}

      {find && (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, top: 0, zIndex: 40, display: "flex", flexDirection: "column", justifyContent: "flex-end", background: dark ? "rgba(0,0,0,.82)" : "rgba(233,233,238,.86)" }}>
          <div style={{ overflowY: "auto", padding: "70px 20px 12px", maxHeight: "70%" }}>
            {q.trim() && results.length === 0 && <div style={{ textAlign: "center", color: sub, padding: 20 }}>{CV.noRes}</div>}
            {results.map((l, i) => <div key={i} style={{ fontSize: 14.5, lineHeight: 1.35, padding: "9px 0", borderBottom: `0.5px solid ${dark ? "rgba(84,84,88,.6)" : "rgba(60,60,67,.18)"}`, color: fg }}>{hl(l)}</div>)}
          </div>
          <div style={{ display: "flex", gap: 10, padding: "0 16px 28px", alignItems: "center" }}>
            <div className={`${gl} ${rnd}`} style={{ flex: 1, height: 52, gap: 10, padding: "0 16px", justifyContent: "flex-start", color: fg }}>
              {I.search}
              <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder={CV.search} style={{ flex: 1, minWidth: 0, background: "transparent", outline: "none", fontSize: 17, color: fg }} />
            </div>
            <button onClick={() => { setFind(false); setQ(""); }} style={{ color: "#0a84ff", fontSize: 17, fontWeight: 600 }}>{CV.done}</button>
          </div>
        </div>
      )}

      {sheet && (
        <div onClick={() => setSheet(false)} style={{ position: "absolute", top: 0, right: 0, bottom: 0, left: 0, zIndex: 45, background: "rgba(0,0,0,.4)", display: "flex", alignItems: "flex-end" }}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", borderRadius: "26px 26px 0 0", background: dark ? "#1c1c1e" : "#f2f2f7", padding: "22px 22px 40px", color: fg }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 18, fontWeight: 700 }}>{CV.info}</div>
              <button onClick={() => setSheet(false)} style={{ color: "#0a84ff", fontSize: 17, fontWeight: 600 }}>{CV.done}</button>
            </div>
            <div style={{ marginTop: 16, fontSize: 16, fontWeight: 600, wordBreak: "break-all" }}>{CV.name}.pdf</div>
            {[[CV.kindL, CV.kind], [CV.pagesL, CV.pages], [CV.ownerL, CV.author], [CV.size, "291 KB"]].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "11px 0", borderBottom: `0.5px solid ${dark ? "rgba(84,84,88,.6)" : "rgba(60,60,67,.18)"}`, fontSize: 15 }}>
                <span style={{ color: sub }}>{k}</span><span>{v}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {toast && <div style={{ position: "absolute", left: 0, right: 0, bottom: 100, display: "flex", justifyContent: "center", zIndex: 50, pointerEvents: "none" }}><div style={{ background: "rgba(40,40,44,.92)", color: "#fff", padding: "10px 16px", borderRadius: 18, fontSize: 14 }}>{toast}</div></div>}
    </div>
  );
}
