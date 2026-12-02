import { useEffect, useRef, useState } from "react";

// Visitor-only scratch space under a note. Everything stays in this browser (localStorage), nothing is sent anywhere.
export type DraftItem = { id: number; kind: "text" | "check" | "file" | "draw"; text: string; done?: boolean; src?: string };

export const loadDraft = (key: string): DraftItem[] => {
  try { return JSON.parse(localStorage.getItem(key) || "[]"); } catch { return []; }
};
export const saveDraft = (key: string, items: DraftItem[]) => {
  try { localStorage.setItem(key, JSON.stringify(items)); } catch { /* storage full or blocked */ }
};

export const DrawPad = ({ dark, onDone }: { dark: boolean; onDone: (src: string | null) => void }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const ink = dark ? "#ffd60a" : "#e5a100";
  const pos = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * ref.current!.width, y: ((e.clientY - r.top) / r.height) * ref.current!.height };
  };
  return (
    <div className="mt-3 rounded-2xl overflow-hidden" style={{ background: dark ? "#1c1c1e" : "#fff", border: "0.5px solid rgba(128,128,128,.35)" }}>
      <canvas
        ref={ref}
        width={700}
        height={380}
        className="w-full block"
        style={{ touchAction: "none", height: 190 }}
        onPointerDown={(e) => { ref.current!.setPointerCapture(e.pointerId); last.current = pos(e); }}
        onPointerMove={(e) => {
          if (!last.current) return;
          const c = ref.current!.getContext("2d")!; const p = pos(e);
          c.strokeStyle = ink; c.lineWidth = 7; c.lineCap = "round"; c.lineJoin = "round";
          c.beginPath(); c.moveTo(last.current.x, last.current.y); c.lineTo(p.x, p.y); c.stroke(); last.current = p;
        }}
        onPointerUp={() => { last.current = null; }}
        onPointerCancel={() => { last.current = null; }}
      />
      <div className="flex justify-between px-4 py-2 text-[16px]" style={{ color: ink }}>
        <button onClick={() => ref.current!.getContext("2d")!.clearRect(0, 0, 700, 380)}>Clear</button>
        <button onClick={() => onDone(null)}>Cancel</button>
        <button className="font-semibold" onClick={() => onDone(ref.current!.toDataURL("image/png"))}>Done</button>
      </div>
    </div>
  );
};

export const NoteDraft = ({ items, setItems, dark, focusId }: { items: DraftItem[]; setItems: (f: (p: DraftItem[]) => DraftItem[]) => void; dark: boolean; focusId: number }) => {
  const sub = dark ? "rgba(235,235,245,.6)" : "rgba(60,60,67,.6)";
  const sep = dark ? "rgba(84,84,88,.6)" : "rgba(60,60,67,.18)";
  const accent = dark ? "#ffd60a" : "#e5a100";
  const [, force] = useState(0);
  useEffect(() => { force((n) => n + 1); }, [focusId]);
  if (!items.length) return null;
  return (
    <div className="px-5 pt-6">
      <div className="text-[13px] mb-1" style={{ color: sub }}>Your additions, only saved in this browser</div>
      {items.map((it) => (
        <div key={it.id} className="flex items-start gap-3 py-2" style={{ borderTop: `0.5px solid ${sep}` }}>
          {it.kind === "check" && (
            <button aria-label={it.done ? "Uncheck" : "Check"} onClick={() => setItems((p) => p.map((x) => (x.id === it.id ? { ...x, done: !x.done } : x)))} className="mt-0.5 shrink-0 w-6 h-6 rounded-full flex items-center justify-center" style={{ border: `1.6px solid ${it.done ? accent : sub}`, background: it.done ? accent : "transparent" }}>
              {it.done && <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#000" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 7.5l3 3 6-7" /></svg>}
            </button>
          )}
          {it.kind === "file" && <svg className="mt-1 shrink-0" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M20.5 11.5l-8.2 8.2a5 5 0 0 1-7-7l8.7-8.7a3.3 3.3 0 0 1 4.7 4.7l-8.6 8.6a1.7 1.7 0 0 1-2.4-2.4l8-8" /></svg>}
          {it.kind === "draw" ? (
            <img src={it.src} alt="Your drawing" className="w-full rounded-xl" style={{ background: dark ? "#1c1c1e" : "#fff" }} />
          ) : it.kind === "file" ? (
            <span className="flex-1 text-[17px] break-all">{it.text} <span style={{ color: sub }}>(not uploaded)</span></span>
          ) : (
            <input
              autoFocus={it.id === focusId}
              value={it.text}
              placeholder={it.kind === "check" ? "To do" : "Write something"}
              onChange={(e) => setItems((p) => p.map((x) => (x.id === it.id ? { ...x, text: e.target.value } : x)))}
              className="flex-1 min-w-0 bg-transparent outline-none text-[17px]"
              style={{ textDecoration: it.done ? "line-through" : undefined, opacity: it.done ? 0.55 : 1 }}
            />
          )}
          <button aria-label="Remove" className="shrink-0 text-[20px] leading-none px-1" style={{ color: sub }} onClick={() => setItems((p) => p.filter((x) => x.id !== it.id))}>×</button>
        </div>
      ))}
    </div>
  );
};
