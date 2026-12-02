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
      <linearGradient id="st-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a3a3a8" /><stop offset="1" stopColor="#6b6b70" /></linearGradient>
      <linearGradient id="st-g" gradientUnits="userSpaceOnUse" x1="0" y1="7" x2="0" y2="57"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#dcdce2" /></linearGradient>
    </defs>
    <rect width="60" height="60" fill="url(#st-bg)" />
    <path d="M51.80 32.46 L55.45 33.60 L55.23 35.73 L51.41 36.08 L50.93 38.08 L54.17 40.13 L53.40 42.13 L49.63 41.49 L48.65 43.29 L51.24 46.11 L49.98 47.84 L46.50 46.24 L45.09 47.73 L46.86 51.13 L45.20 52.47 L42.25 50.03 L40.50 51.10 L41.34 54.84 L39.39 55.71 L37.17 52.59 L35.20 53.17 L35.04 57.00 L32.93 57.33 L31.60 53.74 L29.54 53.80 L28.40 57.45 L26.27 57.23 L25.92 53.41 L23.92 52.93 L21.87 56.17 L19.87 55.40 L20.51 51.63 L18.71 50.65 L15.89 53.24 L14.16 51.98 L15.76 48.50 L14.27 47.09 L10.87 48.86 L9.53 47.20 L11.97 44.25 L10.90 42.50 L7.16 43.34 L6.29 41.39 L9.41 39.17 L8.83 37.20 L5.00 37.04 L4.67 34.93 L8.26 33.60 L8.20 31.54 L4.55 30.40 L4.77 28.27 L8.59 27.92 L9.07 25.92 L5.83 23.87 L6.60 21.87 L10.37 22.51 L11.35 20.71 L8.76 17.89 L10.02 16.16 L13.50 17.76 L14.91 16.27 L13.14 12.87 L14.80 11.53 L17.75 13.97 L19.50 12.90 L18.66 9.16 L20.61 8.29 L22.83 11.41 L24.80 10.83 L24.96 7.00 L27.07 6.67 L28.40 10.26 L30.46 10.20 L31.60 6.55 L33.73 6.77 L34.08 10.59 L36.08 11.07 L38.13 7.83 L40.13 8.60 L39.49 12.37 L41.29 13.35 L44.11 10.76 L45.84 12.02 L44.24 15.50 L45.73 16.91 L49.13 15.14 L50.47 16.80 L48.03 19.75 L49.10 21.50 L52.84 20.66 L53.71 22.61 L50.59 24.83 L51.17 26.80 L55.00 26.96 L55.33 29.07 L51.74 30.40Z M10.399999999999999 32 a19.6 19.6 0 1 0 39.2 0 a19.6 19.6 0 1 0 -39.2 0Z" fillRule="evenodd" fill="url(#st-g)" />
    <circle cx="30" cy="32" r="19.2" fill="none" stroke="#7b7b80" strokeWidth="1.4" opacity=".55" />
    <circle cx="30" cy="32" r="17" fill="none" stroke="url(#st-g)" strokeWidth="1.8" opacity=".9" />
    <circle cx="30" cy="32" r="12.8" fill="none" stroke="#fff" strokeWidth="3" opacity=".28" />
    <line x1="30" y1="32" x2="30.00" y2="49.50" stroke="url(#st-g)" strokeWidth="5.2" strokeLinecap="round" /><line x1="30" y1="32" x2="14.84" y2="23.25" stroke="url(#st-g)" strokeWidth="5.2" strokeLinecap="round" /><line x1="30" y1="32" x2="45.16" y2="23.25" stroke="url(#st-g)" strokeWidth="5.2" strokeLinecap="round" />
    <circle cx="30" cy="32" r="4.2" fill="url(#st-g)" />
    <circle cx="49.5" cy="10.5" r="9.5" fill="#ff3b30" />
    <text x="49.5" y="15" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#fff" fontFamily="-apple-system,Helvetica,Arial,sans-serif">4</text>
  </svg>
);

export const CalendarIcon = () => {
  const d = new Date();
  return (
    <svg viewBox="0 0 60 60" style={box}>
      <defs><linearGradient id="cal-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#ececf1" /></linearGradient></defs>
      <rect width="60" height="60" fill="url(#cal-bg)" />
      <text x="30" y="15.5" textAnchor="middle" fontSize="6.5" letterSpacing=".8" fontWeight="600" fill="#ff3b30" fontFamily="-apple-system,Helvetica,Arial,sans-serif">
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
