import React, { useState } from "react";

const KEYS = ["AC", "+/-", "%", "/", "7", "8", "9", "*", "4", "5", "6", "-", "1", "2", "3", "+", "0", ".", "="];
const OPS: Record<string, string> = { "/": "\u00f7", "*": "\u00d7", "-": "\u2212", "+": "+" };

const fmt = (s: string) => {
  if (s === "Error") return s;
  const [i, f] = s.split(".");
  const n = i.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return f !== undefined ? `${n}.${f}` : n;
};

const calc = (a: number, b: number, op: string) => (op === "+" ? a + b : op === "-" ? a - b : op === "*" ? a * b : b === 0 ? NaN : a / b);
const clean = (n: number) => (Number.isFinite(n) ? String(parseFloat(n.toPrecision(10))) : "Error");

export default function CalcView() {
  const [disp, setDisp] = useState("0");
  const [acc, setAcc] = useState<number | null>(null);
  const [op, setOp] = useState<string | null>(null);
  const [fresh, setFresh] = useState(true);

  const press = (k: string) => {
    if (disp === "Error" && k !== "AC") return;
    if (k === "AC") { setDisp("0"); setAcc(null); setOp(null); setFresh(true); return; }
    if (k === "+/-") { setDisp(disp.startsWith("-") ? disp.slice(1) : disp === "0" ? disp : `-${disp}`); return; }
    if (k === "%") { setDisp(clean(parseFloat(disp) / 100)); setFresh(true); return; }
    if (k in OPS) {
      if (acc !== null && op && !fresh) {
        const r = clean(calc(acc, parseFloat(disp), op));
        setDisp(r); setAcc(r === "Error" ? null : parseFloat(r));
      } else setAcc(parseFloat(disp));
      setOp(k); setFresh(true); return;
    }
    if (k === "=") {
      if (acc !== null && op) { setDisp(clean(calc(acc, parseFloat(disp), op))); setAcc(null); setOp(null); setFresh(true); }
      return;
    }
    if (k === ".") { if (fresh) { setDisp("0."); setFresh(false); } else if (!disp.includes(".")) setDisp(disp + "."); return; }
    if (fresh) { setDisp(k); setFresh(false); } else if (disp.replace(/[-.]/g, "").length < 9) setDisp(disp === "0" ? k : disp + k);
  };

  const size = disp.length > 8 ? 56 : disp.length > 6 ? 70 : 88;
  return (
    <div className="h-full relative" style={{ background: "#000", color: "#fff", fontFamily: "-apple-system, 'SF Pro Display', Helvetica, Arial, sans-serif", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 18px calc(env(safe-area-inset-bottom) + 40px)" }}>
      <div aria-label="Display" style={{ textAlign: "right", fontSize: size, fontWeight: 300, padding: "0 10px 12px", lineHeight: 1.1, whiteSpace: "nowrap", overflow: "hidden" }}>{fmt(disp)}</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        {KEYS.map((k) => {
          const isOp = k in OPS || k === "=";
          const top = k === "AC" || k === "+/-" || k === "%";
          const active = op === k && fresh;
          return (
            <button
              key={k}
              aria-label={OPS[k] ?? k}
              onClick={() => press(k)}
              style={{ gridColumn: k === "0" ? "span 2" : undefined, height: 76, borderRadius: 38, fontSize: 32, fontWeight: 400, textAlign: k === "0" ? "left" : "center", paddingLeft: k === "0" ? 30 : 0, background: active ? "#fff" : isOp ? "#ff9f0a" : top ? "#a5a5a5" : "#333", color: active ? "#ff9f0a" : top ? "#000" : "#fff", WebkitTapHighlightColor: "transparent", transition: "background .15s" }}
            >
              {k === "AC" && disp !== "0" ? "C" : OPS[k] ?? k}
            </button>
          );
        })}
      </div>
    </div>
  );
}
