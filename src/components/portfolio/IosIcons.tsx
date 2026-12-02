// Own hand-drawn SVG recreations of the iOS 26 (Liquid Glass) icon designs,
// drawn from published references. Not Apple's artwork.
// GitHub mark path (c) GitHub, via Simple Icons (CC0): github.com/simple-icons/simple-icons
const box = { width: "100%", height: "100%", display: "block", borderRadius: "22.37%" } as const;

// soft glass highlight shared by most iOS 26 icons
const GlassEdge = () => (
  <rect x="1" y="1" width="58" height="58" rx="13.4" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.2" />
);

export const SettingsIcon = () => (
  <svg viewBox="0 0 60 60" style={box}>
    <defs>
      <linearGradient id="st-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a4a4e" /><stop offset="1" stopColor="#242426" /></linearGradient>
      <linearGradient id="st-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2f2f7" /><stop offset="1" stopColor="#b9b9c0" /></linearGradient>
    </defs>
    <rect width="60" height="60" fill="url(#st-bg)" />
    <g stroke="url(#st-g)" fill="none" strokeLinecap="butt">
      <circle cx="25" cy="25" r="12.5" strokeWidth="7.5" strokeDasharray="5.6 4.2" />
      <circle cx="25" cy="25" r="6.4" strokeWidth="2.6" />
      <circle cx="42.5" cy="41.5" r="8.2" strokeWidth="5.4" strokeDasharray="4 3" />
      <circle cx="42.5" cy="41.5" r="3.9" strokeWidth="2" />
    </g>
    <circle cx="25" cy="25" r="2.6" fill="url(#st-g)" />
    <circle cx="42.5" cy="41.5" r="1.7" fill="url(#st-g)" />
    <path d="M13 12 A16 16 0 0 1 33 8.5" stroke="#fff" strokeOpacity=".5" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <GlassEdge />
  </svg>
);

export const CalendarIcon = () => {
  const d = new Date();
  return (
    <svg viewBox="0 0 60 60" style={box}>
      <defs><linearGradient id="cal-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#ececf1" /></linearGradient></defs>
      <rect width="60" height="60" fill="url(#cal-bg)" />
      <text x="30" y="16.5" textAnchor="middle" fontSize="9" fontWeight="600" fill="#ff3b30" fontFamily="-apple-system,Helvetica,Arial,sans-serif">
        {d.toLocaleDateString("en-US", { weekday: "long" }).toUpperCase()}
      </text>
      <text x="30" y="47" textAnchor="middle" fontSize="32" fontWeight="300" fill="#1c1c1e" fontFamily="-apple-system,Helvetica,Arial,sans-serif">{d.getDate()}</text>
      <GlassEdge />
    </svg>
  );
};

export const ClockIcon = () => {
  const d = new Date();
  const h = ((d.getHours() % 12) + d.getMinutes() / 60) * 30;
  const m = d.getMinutes() * 6;
  const s = d.getSeconds() * 6;
  return (
    <svg viewBox="0 0 60 60" style={box}>
      <defs><radialGradient id="ck-bg" cx=".5" cy=".42" r=".75"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#e9e9ee" /></radialGradient></defs>
      <rect width="60" height="60" fill="url(#ck-bg)" />
      {Array.from({ length: 60 }).map((_, i) => {
        const card = i % 15 === 0;
        return <line key={i} x1="30" y1={card ? 4.6 : 5.4} x2="30" y2={card ? 9.6 : 8} stroke={card ? "#3a3a3c" : "#c7c7cc"} strokeWidth={card ? 2 : 1} transform={`rotate(${i * 6} 30 30)`} />;
      })}
      <text x="30" y="19.5" textAnchor="middle" fontSize="10.5" fontWeight="500" fill="#3a3a3c" fontFamily="-apple-system,Helvetica,Arial,sans-serif">12</text>
      <text x="48.6" y="33.8" textAnchor="middle" fontSize="10.5" fontWeight="500" fill="#3a3a3c" fontFamily="-apple-system,Helvetica,Arial,sans-serif">3</text>
      <text x="11.4" y="33.8" textAnchor="middle" fontSize="10.5" fontWeight="500" fill="#3a3a3c" fontFamily="-apple-system,Helvetica,Arial,sans-serif">9</text>
      <line x1="30" y1="31.5" x2="30" y2="19.5" stroke="#1c1c1e" strokeWidth="3.4" strokeLinecap="round" transform={`rotate(${h} 30 30)`} />
      <line x1="30" y1="31.5" x2="30" y2="13.5" stroke="#1c1c1e" strokeWidth="2.6" strokeLinecap="round" transform={`rotate(${m} 30 30)`} />
      <line x1="30" y1="33.5" x2="30" y2="11.5" stroke="#ff9500" strokeWidth="1.2" strokeLinecap="round" transform={`rotate(${s} 30 30)`} />
      <circle cx="30" cy="30" r="2" fill="#1c1c1e" />
      <circle cx="30" cy="30" r="1" fill="#ff9500" />
      <GlassEdge />
    </svg>
  );
};

export const NotesIcon = () => (
  <svg viewBox="0 0 60 60" style={box}>
    <defs>
      <linearGradient id="nt-y" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe566" /><stop offset="1" stopColor="#ffd60a" /></linearGradient>
      <linearGradient id="nt-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#f4f4f8" /></linearGradient>
    </defs>
    <rect width="60" height="60" fill="url(#nt-w)" />
    <path d="M0 13.4 A13.4 13.4 0 0 1 13.4 0 H46.6 A13.4 13.4 0 0 1 60 13.4 V15 H0 Z" fill="url(#nt-y)" />
    <line x1="7" y1="20.5" x2="53" y2="20.5" stroke="#d4d4da" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="0.1 4.6" />
    <rect x="10" y="30.5" width="34" height="3.4" rx="1.7" fill="#d8d8de" />
    <rect x="10" y="40.5" width="27" height="3.4" rx="1.7" fill="#d8d8de" />
    <GlassEdge />
  </svg>
);

export const SafariIcon = () => (
  <svg viewBox="0 0 60 60" style={box}>
    <defs>
      <radialGradient id="sf-dial" cx=".5" cy=".4" r=".7"><stop offset="0" stopColor="#5fc0ff" /><stop offset="1" stopColor="#0a64e6" /></radialGradient>
      <linearGradient id="sf-red" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff6a5e" /><stop offset="1" stopColor="#f5301d" /></linearGradient>
      <linearGradient id="sf-wht" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#d9e6f5" /></linearGradient>
    </defs>
    <rect width="60" height="60" fill="#f4f6f8" />
    <circle cx="30" cy="30" r="22.6" fill="url(#sf-dial)" />
    <circle cx="30" cy="30" r="22.6" fill="none" stroke="#ffffff" strokeOpacity=".65" strokeWidth="1.4" />
    {Array.from({ length: 48 }).map((_, i) => (
      <line key={i} x1="30" y1="9.6" x2="30" y2="12.4" stroke="#fff" strokeOpacity=".9" strokeWidth="1.1" transform={`rotate(${i * 7.5} 30 30)`} />
    ))}
    <g transform="rotate(45 30 30)">
      <path d="M30 12.5 L34.6 30 L25.4 30 Z" fill="url(#sf-red)" />
      <path d="M30 47.5 L34.6 30 L25.4 30 Z" fill="url(#sf-wht)" />
    </g>
    <GlassEdge />
  </svg>
);

export const FilesIcon = () => (
  <svg viewBox="0 0 60 60" style={box}>
    <defs>
      <linearGradient id="fl-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#ececf2" /></linearGradient>
      <linearGradient id="fl-f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#63baff" /><stop offset="1" stopColor="#0a84ff" /></linearGradient>
    </defs>
    <rect width="60" height="60" fill="url(#fl-bg)" />
    <path d="M9 22 a4 4 0 0 1 4-4 h9.5 l4 4.2 H47 a4 4 0 0 1 4 4 v3 H9 Z" fill="#9dccff" />
    <rect x="9" y="26" width="42" height="17.5" rx="4" fill="url(#fl-f)" />
    <line x1="13" y1="28.4" x2="47" y2="28.4" stroke="#fff" strokeOpacity=".7" strokeWidth="1.3" strokeLinecap="round" />
    <GlassEdge />
  </svg>
);

export const MailIcon = () => (
  <svg viewBox="0 0 60 60" style={box}>
    <defs>
      <linearGradient id="ml-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7cc7fa" /><stop offset="1" stopColor="#0a5bff" /></linearGradient>
      <linearGradient id="ml-e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity=".98" /><stop offset="1" stopColor="#e8f1fd" stopOpacity=".82" /></linearGradient>
    </defs>
    <rect width="60" height="60" fill="url(#ml-bg)" />
    <rect x="10.5" y="18" width="39" height="25" rx="5" fill="url(#ml-e)" />
    <path d="M12 19.5 L30 32.5 L48 19.5" fill="none" stroke="#ffffff" strokeOpacity=".95" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M12 19.5 L30 32.5 L48 19.5" fill="none" stroke="#9cc2f2" strokeOpacity=".5" strokeWidth=".9" strokeLinejoin="round" />
    <path d="M12 41.5 L22.5 33 M48 41.5 L37.5 33" stroke="#9cc2f2" strokeOpacity=".45" strokeWidth=".9" fill="none" />
    <GlassEdge />
  </svg>
);

export const TerminalIcon = () => (
  <svg viewBox="0 0 60 60" style={box}>
    <rect width="60" height="60" fill="#1c1c1e" />
    <path d="M17 22l9 8-9 8" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="30" y1="40" x2="43" y2="40" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />
  </svg>
);

const GH_PATH = "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12";

export const GithubIcon = () => (
  <svg viewBox="0 0 60 60" style={box}>
    <defs><linearGradient id="gh-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24292f" /><stop offset="1" stopColor="#0d1117" /></linearGradient></defs>
    <rect width="60" height="60" fill="url(#gh-bg)" />
    <g transform="translate(13.5 13.5) scale(1.375)">
      <path d={GH_PATH} fill="#fff" fillOpacity=".96" />
    </g>
    <GlassEdge />
  </svg>
);
