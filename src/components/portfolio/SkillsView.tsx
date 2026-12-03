import { useEffect, useState } from "react";
import { skillGroups } from "~/data/content";
import { Frame } from "./IosGlass";
import { skillsText, SKILLS_KEY, listColors } from "./skillsText";

// Reminders-style checklist: tap a skill to tick it, progress counts up, state is remembered on this device.
const load = (): string[] => {
  try {
    const v = JSON.parse(localStorage.getItem(SKILLS_KEY) || "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
};

const pal = (dark: boolean) => ({
  page: dark ? "#000" : "#f2f2f7",
  card: dark ? "#1c1c1e" : "#fff",
  text: dark ? "#fff" : "#000",
  sub: "#8e8e93",
  line: dark ? "#38383a" : "#e5e5ea",
  ring: dark ? "#636366" : "#c7c7cc",
  track: dark ? "#2c2c2e" : "#e5e5ea"
});

const Row = ({ name, color, on, toggle, p }: { name: string; color: string; on: boolean; toggle: (n: string) => void; p: ReturnType<typeof pal> }) => (
  <button
    aria-label={name}
    aria-pressed={on}
    onClick={() => toggle(name)}
    style={{ display: "flex", alignItems: "center", gap: 14, width: "100%", textAlign: "left", padding: "11px 16px", background: "transparent", WebkitTapHighlightColor: "transparent", borderBottom: `0.5px solid ${p.line}` }}
  >
    <span style={{ position: "relative", width: 24, height: 24, flexShrink: 0 }}>
      <span style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `1.6px solid ${on ? color : p.ring}`, background: on ? color : "transparent", transform: on ? "scale(1)" : "scale(1)", transition: "background .25s cubic-bezier(.4,0,.2,1), border-color .25s cubic-bezier(.4,0,.2,1)" }} />
      <svg viewBox="0 0 24 24" width="24" height="24" style={{ position: "absolute", inset: 0 }}>
        <path d="M7 12.5l3.4 3.4L17 9" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="16" strokeDashoffset={on ? 0 : 16} style={{ transition: "stroke-dashoffset .3s cubic-bezier(.4,0,.2,1) .08s" }} />
      </svg>
    </span>
    <span style={{ fontSize: 17, color: on ? "#8e8e93" : p.text, textDecoration: on ? "line-through" : "none", transition: "color .3s", flex: 1 }}>{name}</span>
  </button>
);

export default function SkillsView() {
  const dark = useStore((st) => st.dark);
  const p = pal(dark);
  const [done, setDone] = useState<string[]>(load);
  useEffect(() => {
    try { localStorage.setItem(SKILLS_KEY, JSON.stringify(done)); } catch { /* storage unavailable */ }
  }, [done]);
  const total = skillGroups.reduce((n, g) => n + g.items.length, 0);
  const toggle = (n: string) => setDone((d) => (d.includes(n) ? d.filter((x) => x !== n) : [...d, n]));
  const count = done.length;

  return (
    <Frame bg={p.page} light={!dark}>
      <div style={{ padding: "0 20px 6px" }}>
        <div style={{ fontSize: 34, fontWeight: 700, color: "#ff9500", lineHeight: 1.15 }}>{skillsText.title}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, paddingTop: 2, fontSize: 15, color: "#8e8e93" }}>
          <span aria-label="Progress">{count} {skillsText.of} {total} {skillsText.completed}</span>
          {count > 0 && (
            <>
              <span>{"\u00b7"}</span>
              <button onClick={() => setDone([])} style={{ fontSize: 15, color: "#ff9500", fontWeight: 500, padding: 0, background: "transparent" }}>{skillsText.reset}</button>
            </>
          )}
        </div>
        <div style={{ height: 4, borderRadius: 2, background: p.track, marginTop: 10, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${(count / total) * 100}%`, background: "#ff9500", borderRadius: 2, transition: "width .35s cubic-bezier(.4,0,.2,1)" }} />
        </div>
      </div>
      {skillGroups.map((g, i) => {
        const color = listColors[i % listColors.length];
        const n = g.items.filter((x) => done.includes(x)).length;
        return (
          <div key={g.title} style={{ padding: "18px 16px 0" }}>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", padding: "0 4px 6px" }}>
              <span style={{ fontSize: 20, fontWeight: 700, color }}>{g.title}</span>
              <span style={{ fontSize: 15, color: "#8e8e93" }}>{n}/{g.items.length}</span>
            </div>
            <div style={{ fontSize: 13, color: "#8e8e93", padding: "0 4px 8px" }}>{g.text}</div>
            <div style={{ background: p.card, borderRadius: 12, overflow: "hidden" }}>
              {g.items.map((it) => (
                <Row key={it} name={it} color={color} on={done.includes(it)} toggle={toggle} p={p} />
              ))}
            </div>
          </div>
        );
      })}
    </Frame>
  );
}
