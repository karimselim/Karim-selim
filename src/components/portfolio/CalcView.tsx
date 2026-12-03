import React, { useRef, useState } from "react";
import { TOP } from "./IosGlass";
import { palette, glassBtnStyle, sheetStyle, keyShadow, ORANGE, FONT } from "./calcStyle";

// iOS-style calculator: AC/C, chained operations, repeat "=", percent, +/-, thousands separators,
// shrinking display, highlighted pending operator, pressed states, swipe on the display to delete a digit.
const ROWS = [["DEL", "AC", "%", "/"], ["7", "8", "9", "*"], ["4", "5", "6", "-"], ["1", "2", "3", "+"], ["+/-", "0", ".", "="]];
const OPS: Record<string, string> = { "/": "\u00f7", "*": "\u00d7", "-": "\u2212", "+": "+" };

const calc = (a: number, b: number, op: string) => (op === "+" ? a + b : op === "-" ? a - b : op === "*" ? a * b : b === 0 ? NaN : a / b);

// Result to display string: 9 significant digits, exponent form when too large or too small.
const out = (n: number) => {
  if (!Number.isFinite(n)) return "Error";
  if (n === 0) return "0";
  const a = Math.abs(n);
  if (a >= 1e9 || a < 1e-6) return n.toExponential(5).replace(/\.?0+e/, "e").replace("e+", "e+");
  return String(parseFloat(n.toPrecision(9)));
};

const show = (s: string) => {
  if (s === "Error" || s.includes("e")) return s;
  const neg = s.startsWith("-");
  const [i, f] = (neg ? s.slice(1) : s).split(".");
  const n = i.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${neg ? "-" : ""}${n}${f !== undefined ? `.${f}` : ""}`;
};

export default function CalcView() {
  const [disp, setDisp] = useState("0");
  const [acc, setAcc] = useState<number | null>(null);
  const [op, setOp] = useState<string | null>(null);
  const [fresh, setFresh] = useState(true); // next digit starts a new number
  const [hl, setHl] = useState<string | null>(null); // operator highlighted until a digit is typed
  const [last, setLast] = useState<{ op: string; v: number } | null>(null); // for repeated "="
  const [down, setDown] = useState<string | null>(null);
  const sx = useRef<number | null>(null);
  const dark = useStore((st) => st.dark);
  const [hist, setHist] = useState<{ q: string; r: string }[]>([]);
  const [panel, setPanel] = useState<"" | "hist" | "mode">("");
  const [shownPanel, setShownPanel] = useState<"hist" | "mode">("hist"); // keeps the content while the menu animates out
  const toggle = (k: "hist" | "mode") => { if (panel === k) setPanel(""); else { setShownPanel(k); setPanel(k); } };

  const clearAll = () => { setDisp("0"); setAcc(null); setOp(null); setFresh(true); setHl(null); setLast(null); };

  const press = (k: string) => {
    if (disp === "Error" && k !== "AC") return;
    const cur = parseFloat(disp);
    if (k === "DEL") { backspace(); return; }
    if (k === "AC") {
      if (disp !== "0" && !fresh) { setDisp("0"); setFresh(true); if (op) setHl(op); } // "C": clear the entry only
      else clearAll();
      return;
    }
    if (k === "+/-") {
      if (fresh && hl) { setDisp("-0"); setFresh(false); setHl(null); return; }
      setDisp(disp.startsWith("-") ? disp.slice(1) : `-${disp}`);
      return;
    }
    if (k === "%") {
      const v = acc !== null && op && (op === "+" || op === "-") ? (acc * cur) / 100 : cur / 100;
      setDisp(out(v)); setFresh(true); setHl(null);
      return;
    }
    if (k in OPS) {
      if (acc !== null && op && !fresh) {
        const r = calc(acc, cur, op);
        setDisp(out(r)); setAcc(Number.isFinite(r) ? parseFloat(out(r)) : null);
      } else if (acc === null || !op) setAcc(cur);
      setOp(k); setHl(k); setFresh(true); setLast(null);
      return;
    }
    if (k === "=") {
      if (acc !== null && op) {
        const v = fresh && hl ? acc : cur; // "5 + =" uses the shown number for both sides
        const r = calc(acc, v, op);
        setLast({ op, v }); setDisp(out(r));
        setHist((h) => [{ q: `${show(out(acc))} ${OPS[op]} ${show(out(v))}`, r: show(out(r)) }, ...h].slice(0, 12));
      } else if (last) setDisp(out(calc(cur, last.v, last.op)));
      setAcc(null); setOp(null); setHl(null); setFresh(true);
      return;
    }
    if (k === ".") {
      if (fresh) { setDisp("0."); setFresh(false); setHl(null); }
      else if (!disp.includes(".")) setDisp(disp + ".");
      return;
    }
    setHl(null);
    if (fresh) { setDisp(k); setFresh(false); }
    else if (disp.replace(/[-.]/g, "").length < 9) setDisp(disp === "0" ? k : disp === "-0" ? `-${k}` : disp + k);
  };

  const backspace = () => {
    if (fresh || disp === "Error") return;
    const n = disp.slice(0, -1);
    setDisp(n === "" || n === "-" ? "0" : n);
    if (n === "" || n === "-") setFresh(true);
  };

  const text = show(disp);
  const size = Math.max(48, Math.min(92, Math.floor(330 / (text.length * 0.56))));
  const label = (k: string) => (k === "AC" ? (disp !== "0" && !fresh ? "C" : "AC") : k === "DEL" ? "Delete" : OPS[k] ?? k);
  const C = palette(dark);
  const fg = C.fg;
  const glassBtn = glassBtnStyle(C);
  return (
    <div className="h-full relative" style={{ background: C.bg, color: fg, fontFamily: FONT, display: "flex", flexDirection: "column", justifyContent: "flex-end", paddingInline: 20, paddingBottom: "calc(env(safe-area-inset-bottom) + 24px)", transition: "background .3s" }}>
      <div style={{ position: "absolute", left: 20, right: 20, top: `calc(${TOP} + 14px)`, display: "flex", justifyContent: "space-between", zIndex: 3 }}>
        <button aria-label="History" onClick={() => toggle("hist")} style={glassBtn}>
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M4.2 13a8.8 8.8 0 1 0 2.9-6.5" /><path d="M3.6 4.6v4.4h4.4" /><path d="M13 8v5.4l3.4 2" /></svg>
        </button>
        <button aria-label="Mode" onClick={() => toggle("mode")} style={glassBtn}>
          <svg width="24" height="26" viewBox="0 0 24 26" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round"><rect x="4.5" y="2.8" width="15" height="20.4" rx="3.2" /><rect x="7.6" y="6" width="8.8" height="3.8" rx="1" /><g fill="currentColor" stroke="none"><circle cx="8.6" cy="13.6" r="1.1" /><circle cx="12" cy="13.6" r="1.1" /><circle cx="15.4" cy="13.6" r="1.1" /><circle cx="8.6" cy="17" r="1.1" /><circle cx="12" cy="17" r="1.1" /><circle cx="15.4" cy="17" r="1.1" /><circle cx="8.6" cy="20.2" r="1.1" /><circle cx="12" cy="20.2" r="1.1" /><circle cx="15.4" cy="20.2" r="1.1" /></g></svg>
        </button>
      </div>
      {/* tapping anywhere outside an open menu closes it, like iOS (the menu itself sits above this layer) */}
      {panel && <div aria-hidden="true" onClick={() => setPanel("")} style={{ position: "absolute", inset: 0, zIndex: 2 }} />}
      <div aria-hidden={!panel} style={sheetStyle(C, `calc(${TOP} + 70px)`, shownPanel === "hist" ? "left" : "right", !!panel)}>
          {shownPanel === "mode" ? (
            <div style={{ display: "flex", justifyContent: "space-between", paddingBlock: 12, fontSize: 17 }}><span>Basic</span><span style={{ color: "#ff9500" }}>{"\u2713"}</span></div>
          ) : hist.length === 0 ? (
            <div style={{ paddingBlock: 14, fontSize: 15, color: C.sub }}>No history yet</div>
          ) : hist.map((h, i) => (
            <div key={i} style={{ paddingBlock: 10, borderTop: i ? `.5px solid ${C.line}` : "none", textAlign: "right" }}>
              <div style={{ fontSize: 14, color: C.sub }}>{h.q}</div>
              <div style={{ fontSize: 24, fontWeight: 300 }}>{h.r}</div>
            </div>
          ))}
        </div>
      <div
        aria-label="Display"
        onClick={() => setPanel("")}
        onTouchStart={(e) => { sx.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => { if (sx.current !== null && Math.abs(e.changedTouches[0].clientX - sx.current) > 30) backspace(); sx.current = null; }}
        style={{ textAlign: "right", fontSize: size, fontWeight: 300, paddingInline: 12, paddingBottom: 22, lineHeight: 1.1, whiteSpace: "nowrap", overflow: "hidden", minHeight: 100, display: "flex", alignItems: "flex-end", justifyContent: "flex-end", touchAction: "pan-y" }}
      >
        {text}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        {ROWS.flat().map((k) => {
          const isOp = k in OPS || k === "=";
          const kind = isOp ? "op" : k === "AC" || k === "DEL" || k === "%" ? "top" : "num";
          const active = hl === k;
          const pr = down === k;
          const bg = active ? (dark ? "#fff" : "#fff") : pr ? (kind === "op" ? "#ffc57a" : kind === "top" ? C.topDown : C.numDown) : kind === "op" ? ORANGE : kind === "top" ? C.top : C.num;
          const col = active ? "#ff9500" : kind === "op" ? "#fff" : fg;
          return (
            <button
              key={k}
              aria-label={label(k)}
              onClick={() => press(k)}
              onPointerDown={() => setDown(k)}
              onPointerUp={() => setDown(null)}
              onPointerCancel={() => setDown(null)}
              onPointerLeave={() => setDown(null)}
              style={{ height: 76, borderRadius: 38, border: 0, background: bg, color: col, boxShadow: keyShadow(C, kind), display: "flex", alignItems: "center", justifyContent: "center", fontSize: kind === "top" ? 32 : 38, fontWeight: 300, WebkitTapHighlightColor: "transparent", transition: pr ? "none" : "background .35s cubic-bezier(.4,0,.2,1), color .2s", touchAction: "manipulation" }}
            >
              <Sym k={k} text={label(k)} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Keys drawn as strokes so they match the glass look at any size.
function Sym({ k, text }: { k: string; text: string }) {
  const p = { width: 34, height: 34, viewBox: "0 0 34 34", fill: "none", stroke: "currentColor", strokeWidth: 2.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (k === "/") return <svg {...p}><path d="M7 17h20" /><circle cx="17" cy="8" r=".6" fill="currentColor" /><circle cx="17" cy="26" r=".6" fill="currentColor" /></svg>;
  if (k === "*") return <svg {...p}><path d="M9 9l16 16M25 9L9 25" /></svg>;
  if (k === "-") return <svg {...p}><path d="M7 17h20" /></svg>;
  if (k === "+") return <svg {...p}><path d="M7 17h20M17 7v20" /></svg>;
  if (k === "=") return <svg {...p}><path d="M8 13h18M8 21h18" /></svg>;
  if (k === "+/-") return <svg {...p} strokeWidth={2.2}><path d="M6 8h8M10 4v8" /><path d="M25 5L9 29" /><path d="M20 26h8" /></svg>;
  if (k === "DEL") return <svg {...p} width={40} height={34} viewBox="0 0 40 34" strokeWidth={2.2}><path d="M13.5 6h19a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3h-19L3.5 17z" /><path d="M20 12l10 10M30 12L20 22" /></svg>;
  return <>{text}</>;
}
