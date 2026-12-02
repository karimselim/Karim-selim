import React, { useRef, useState } from "react";

// iOS-style calculator: AC/C, chained operations, repeat "=", percent, +/-, thousands separators,
// shrinking display, highlighted pending operator, pressed states, swipe on the display to delete a digit.
const ROWS = [["AC", "+/-", "%", "/"], ["7", "8", "9", "*"], ["4", "5", "6", "-"], ["1", "2", "3", "+"], ["0", ".", "="]];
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

const BG = { num: "#333333", top: "#a5a5a5", op: "#ff9f0a" };
const BG_DOWN = { num: "#737373", top: "#d9d9d9", op: "#fcc78a" };

export default function CalcView() {
  const [disp, setDisp] = useState("0");
  const [acc, setAcc] = useState<number | null>(null);
  const [op, setOp] = useState<string | null>(null);
  const [fresh, setFresh] = useState(true); // next digit starts a new number
  const [hl, setHl] = useState<string | null>(null); // operator highlighted until a digit is typed
  const [last, setLast] = useState<{ op: string; v: number } | null>(null); // for repeated "="
  const [down, setDown] = useState<string | null>(null);
  const sx = useRef<number | null>(null);

  const clearAll = () => { setDisp("0"); setAcc(null); setOp(null); setFresh(true); setHl(null); setLast(null); };

  const press = (k: string) => {
    if (disp === "Error" && k !== "AC") return;
    const cur = parseFloat(disp);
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
  const size = Math.max(44, Math.min(88, Math.floor(318 / (text.length * 0.56))));
  const label = (k: string) => (k === "AC" ? (disp !== "0" && !fresh ? "C" : "AC") : OPS[k] ?? k);

  return (
    <div className="h-full relative" style={{ background: "#000", color: "#fff", fontFamily: "-apple-system, 'SF Pro Display', Helvetica, Arial, sans-serif", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 18px calc(env(safe-area-inset-bottom) + 40px)", userSelect: "none" }}>
      <div
        aria-label="Display"
        onTouchStart={(e) => { sx.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => { if (sx.current !== null && Math.abs(e.changedTouches[0].clientX - sx.current) > 30) backspace(); sx.current = null; }}
        style={{ textAlign: "right", fontSize: size, fontWeight: 300, padding: "0 10px 12px", lineHeight: 1.1, whiteSpace: "nowrap", overflow: "hidden", minHeight: 100, display: "flex", alignItems: "flex-end", justifyContent: "flex-end", touchAction: "pan-y" }}
      >
        {text}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        {ROWS.flat().map((k) => {
          const isOp = k in OPS || k === "=";
          const kind = isOp ? "op" : k === "AC" || k === "+/-" || k === "%" ? "top" : "num";
          const active = hl === k;
          const pr = down === k;
          return (
            <button
              key={k}
              aria-label={label(k)}
              onClick={() => press(k)}
              onPointerDown={() => setDown(k)}
              onPointerUp={() => setDown(null)}
              onPointerCancel={() => setDown(null)}
              onPointerLeave={() => setDown(null)}
              style={{ gridColumn: k === "0" ? "span 2" : undefined, height: 76, borderRadius: 38, fontSize: kind === "top" && k !== "+/-" ? 30 : 34, fontWeight: 400, textAlign: k === "0" ? "left" : "center", paddingLeft: k === "0" ? 30 : 0, background: active ? "#fff" : pr ? BG_DOWN[kind] : BG[kind], color: active ? "#ff9f0a" : kind === "top" ? "#000" : "#fff", WebkitTapHighlightColor: "transparent", transition: pr ? "none" : "background .35s cubic-bezier(.4,0,.2,1), color .2s", touchAction: "manipulation" }}
            >
              {label(k)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
