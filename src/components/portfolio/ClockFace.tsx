// The clock face Karim picked: the iOS Clock app icon look, drawn from scratch in SVG.
// White rounded square, light grey minute ticks, black hour ticks, 12/3/6/9 numerals, black hour
// and minute hands, orange second hand. Only the face is copied, the background is the app's own.
const TICKS = Array.from({ length: 60 }, (_, i) => i);
const NUMERALS: { n: string; x: number; y: number }[] = [
  { n: "12", x: 100, y: 42 },
  { n: "3", x: 158, y: 100 },
  { n: "6", x: 100, y: 158 },
  { n: "9", x: 42, y: 100 }
];

export default function ClockFace({ now }: { now: Date }) {
  const s = now.getSeconds();
  const m = now.getMinutes() + s / 60;
  const h = (now.getHours() % 12) + m / 60;
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label="Clock face" style={{ width: "100%", maxWidth: 250, aspectRatio: "1", display: "block" }}>
      <rect x="1" y="1" width="198" height="198" rx="46" fill="#fff" stroke="rgba(0,0,0,.08)" strokeWidth="1.5" />
      <rect x="8" y="8" width="184" height="184" rx="40" fill="none" stroke="#ececec" strokeWidth="1.5" />
      {TICKS.map((i) => {
        const hour = i % 5 === 0;
        return (
          <line
            key={i}
            x1="100"
            y1="12"
            x2="100"
            y2={hour ? 30 : 21}
            stroke={hour ? "#2c2c2e" : "#c7c7cc"}
            strokeWidth={hour ? 5 : 2}
            strokeLinecap="round"
            transform={`rotate(${i * 6} 100 100)`}
          />
        );
      })}
      {NUMERALS.map((n) => (
        <text key={n.n} x={n.x} y={n.y} textAnchor="middle" dominantBaseline="central" fontSize="21" fontWeight="500" fill="#3a3a3c" fontFamily="-apple-system, 'SF Pro Display', Helvetica, Arial, sans-serif">{n.n}</text>
      ))}
      <g transform={`rotate(${h * 30} 100 100)`}>
        <line x1="100" y1="100" x2="100" y2="44" stroke="#000" strokeWidth="9" strokeLinecap="round" />
        <circle cx="100" cy="66" r="5.5" fill="#fff" stroke="#000" strokeWidth="3" />
      </g>
      <g transform={`rotate(${m * 6} 100 100)`}>
        <line x1="100" y1="100" x2="100" y2="24" stroke="#000" strokeWidth="6.5" strokeLinecap="round" />
      </g>
      <g transform={`rotate(${s * 6} 100 100)`}>
        <line x1="100" y1="112" x2="100" y2="20" stroke="#ff9f0a" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <circle cx="100" cy="100" r="3.6" fill="#ff9f0a" />
    </svg>
  );
}
