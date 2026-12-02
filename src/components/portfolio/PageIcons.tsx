// Own-drawn app icons for home page 2 (Calendar, Reminders-style Skills, Clock, Calculator).
// Drawn from scratch as SVG in an iOS-like style: full-bleed art, the 60px slot rounds the corners.
// Not Apple's artwork and not from an icon pack.
const FONT = "-apple-system,'SF Pro Display','Helvetica Neue',Helvetica,Arial,sans-serif";
const svg = { width: "100%", height: "100%", display: "block" } as const;

const Gloss = ({ id }: { id: string }) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity=".16" />
        <stop offset=".5" stopColor="#fff" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity=".06" />
      </linearGradient>
    </defs>
    <rect width="60" height="60" fill={`url(#${id})`} />
  </>
);

export const CalIcon = () => {
  const d = new Date();
  const wd = d.toLocaleDateString("en-US", { weekday: "long" }).toUpperCase();
  const day = d.getDate();
  return (
    <svg viewBox="0 0 60 60" style={svg} role="img" aria-label="Calendar">
      <rect width="60" height="60" fill="#fff" />
      <text x="30" y="17.5" textAnchor="middle" fontSize="9" fontWeight="600" letterSpacing=".3" fill="#ff3b30" fontFamily={FONT}>{wd.slice(0, 3)}</text>
      <text x="30" y="46" textAnchor="middle" fontSize="33" fontWeight="300" fill="#1c1c1e" fontFamily={FONT}>{day}</text>
      <Gloss id="g-cal" />
    </svg>
  );
};

export const RemindersIcon = () => (
  <svg viewBox="0 0 60 60" style={svg} role="img" aria-label="Skills">
    <rect width="60" height="60" fill="#fff" />
    {[{ y: 15, c: "#ff9500" }, { y: 30, c: "#0a84ff" }, { y: 45, c: "#ff3b30" }].map((r, i) => (
      <g key={i}>
        <circle cx="14" cy={r.y} r="5" fill="none" stroke={r.c} strokeWidth="2" />
        <circle cx="14" cy={r.y} r="2.6" fill={r.c} />
        <rect x="24" y={r.y - 1} width="26" height="2" rx="1" fill="#d1d1d6" />
        {i < 2 && <rect x="24" y={r.y + 7} width="30" height=".8" fill="#e5e5ea" />}
      </g>
    ))}
    <Gloss id="g-rem" />
  </svg>
);

export const ClockAppIcon = () => {
  const d = new Date();
  const h = ((d.getHours() % 12) + d.getMinutes() / 60) * 30;
  const m = d.getMinutes() * 6;
  const s = d.getSeconds() * 6;
  const nums = Array.from({ length: 12 }, (_, i) => {
    const a = ((i + 1) * 30 * Math.PI) / 180;
    return { n: i + 1, x: 30 + Math.sin(a) * 19.5, y: 30 - Math.cos(a) * 19.5 + 2.2 };
  });
  return (
    <svg viewBox="0 0 60 60" style={svg} role="img" aria-label="Clock">
      <rect width="60" height="60" fill="#000" />
      {Array.from({ length: 60 }).map((_, i) => (
        <line key={i} x1="30" y1={i % 5 === 0 ? 3.2 : 3.6} x2="30" y2={i % 5 === 0 ? 5.4 : 4.9} stroke={i % 5 === 0 ? "#fff" : "#8e8e93"} strokeWidth={i % 5 === 0 ? 1 : .6} transform={`rotate(${i * 6} 30 30)`} />
      ))}
      {nums.map((o) => (
        <text key={o.n} x={o.x} y={o.y} textAnchor="middle" fontSize="6.4" fontWeight="500" fill="#fff" fontFamily={FONT}>{o.n}</text>
      ))}
      <line x1="30" y1="31.5" x2="30" y2="19" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" transform={`rotate(${h} 30 30)`} />
      <line x1="30" y1="31.5" x2="30" y2="11" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" transform={`rotate(${m} 30 30)`} />
      <line x1="30" y1="34" x2="30" y2="9.5" stroke="#ff9f0a" strokeWidth=".9" strokeLinecap="round" transform={`rotate(${s} 30 30)`} />
      <circle cx="30" cy="30" r="1.9" fill="#ff9f0a" />
      <circle cx="30" cy="30" r=".7" fill="#000" />
      <Gloss id="g-clk" />
    </svg>
  );
};

export const CalcAppIcon = () => (
  <svg viewBox="0 0 60 60" style={svg} role="img" aria-label="Calculator">
    <rect width="60" height="60" fill="#1c1c1e" />
    <rect x="8" y="8" width="44" height="12" rx="3" fill="#2c2c2e" />
    <text x="49" y="17.6" textAnchor="end" fontSize="9" fontWeight="300" fill="#fff" fontFamily={FONT}>0</text>
    {[0, 1, 2].map((r) =>
      [0, 1, 2, 3].map((c) => (
        <rect key={`${r}${c}`} x={8 + c * 11.6} y={24 + r * 11.6} width="9.6" height="9.6" rx="4.8" fill={c === 3 ? "#ff9f0a" : r === 0 && c < 3 ? "#a5a5a5" : "#505052"} />
      ))
    )}
    <Gloss id="g-calc" />
  </svg>
);
