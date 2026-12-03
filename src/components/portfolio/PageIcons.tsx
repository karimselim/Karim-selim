import { useEffect, useState } from "react";
import ClockFace from "./ClockFace";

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

// The clock face Karim picked, as the app icon: white face, black ticks and hands, orange second
// hand, ticking once a second like the real one.
export const ClockAppIcon = () => {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const i = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(i);
  }, []);
  return <ClockFace now={now} />;
};

// The iOS 26 Calculator icon Karim picked: a light tile with a small dark calculator inside it,
// grey number keys and an orange operator column. Drawn here, no Apple artwork.
export const CalcAppIcon = () => (
  <svg viewBox="0 0 60 60" style={svg} role="img" aria-label="Calculator">
    <defs>
      <linearGradient id="c-tile" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#e5e5e8" />
      </linearGradient>
      <linearGradient id="c-body" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5a5a5e" />
        <stop offset="1" stopColor="#3b3b3e" />
      </linearGradient>
      <linearGradient id="c-disp" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#adadb2" />
        <stop offset="1" stopColor="#6a6a6e" />
      </linearGradient>
    </defs>
    <rect width="60" height="60" fill="url(#c-tile)" />
    <rect x="16.4" y="8.6" width="28.6" height="43.5" rx="4.6" fill="url(#c-body)" />
    <rect x="18.6" y="11.4" width="24.4" height="9.6" rx="2.4" fill="url(#c-disp)" />
    {[0, 1, 2].map((r) =>
      [0, 1, 2].map((c) => (
        <circle key={`${r}${c}`} cx={22.9 + c * 8.1} cy={29.1 + r * 8.6} r="3.7" fill={c === 2 ? "#ff9f0a" : "#dcdce1"} />
      ))
    )}
    <Gloss id="g-calc" />
  </svg>
);
