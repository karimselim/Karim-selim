// Own artwork in the iOS icon style (flat gradient, squircle). Not Apple's artwork.
const box = { width: "100%", height: "100%", display: "block", borderRadius: "22.37%" } as const;

export const SettingsIcon = () => (
  <svg viewBox="0 0 60 60" style={box}>
    <defs><linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d4d4d9" /><stop offset="1" stopColor="#8e8e93" /></linearGradient></defs>
    <rect width="60" height="60" fill="url(#gs)" />
    <circle cx="30" cy="30" r="17" fill="none" stroke="#3c3c43" strokeWidth="6" strokeDasharray="6.7 6.7" />
    <circle cx="30" cy="30" r="13" fill="#3c3c43" />
    <circle cx="30" cy="30" r="5.5" fill="#a8a8ad" />
  </svg>
);

export const CalendarIcon = () => {
  const d = new Date();
  return (
    <svg viewBox="0 0 60 60" style={box}>
      <rect width="60" height="60" fill="#fff" />
      <text x="30" y="17" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#ff3b30" fontFamily="-apple-system,Helvetica,Arial,sans-serif">
        {d.toLocaleDateString("en-US", { weekday: "long" }).toUpperCase()}
      </text>
      <text x="30" y="47" textAnchor="middle" fontSize="33" fontWeight="300" fill="#111" fontFamily="-apple-system,Helvetica,Arial,sans-serif">{d.getDate()}</text>
    </svg>
  );
};

export const ClockIcon = () => {
  const d = new Date();
  const h = ((d.getHours() % 12) + d.getMinutes() / 60) * 30;
  const m = d.getMinutes() * 6;
  return (
    <svg viewBox="0 0 60 60" style={box}>
      <rect width="60" height="60" fill="#000" />
      <circle cx="30" cy="30" r="25" fill="#fff" />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={i} x1="30" y1="7.5" x2="30" y2={i % 3 === 0 ? 11.5 : 10} stroke="#111" strokeWidth={i % 3 === 0 ? 1.6 : 1} transform={`rotate(${i * 30} 30 30)`} />
      ))}
      <line x1="30" y1="30" x2="30" y2="17" stroke="#111" strokeWidth="2.4" strokeLinecap="round" transform={`rotate(${h} 30 30)`} />
      <line x1="30" y1="30" x2="30" y2="11" stroke="#111" strokeWidth="1.8" strokeLinecap="round" transform={`rotate(${m} 30 30)`} />
      <line x1="30" y1="34" x2="30" y2="10" stroke="#ff9500" strokeWidth="1" transform="rotate(150 30 30)" />
      <circle cx="30" cy="30" r="1.8" fill="#ff9500" />
    </svg>
  );
};

export const NotesIcon = () => (
  <svg viewBox="0 0 60 60" style={box}>
    <rect width="60" height="60" fill="#fff" />
    <rect width="60" height="17" fill="#ffd60a" />
    {[26, 34, 42, 50].map((y) => <line key={y} x1="0" y1={y} x2="60" y2={y} stroke="#e5e5ea" strokeWidth="1" />)}
    <line x1="9" y1="9" x2="35" y2="9" stroke="#b58900" strokeWidth="2" strokeLinecap="round" opacity=".55" />
  </svg>
);

export const SafariIcon = () => (
  <svg viewBox="0 0 60 60" style={box}>
    <defs><linearGradient id="sf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5ac8fa" /><stop offset="1" stopColor="#0a6cff" /></linearGradient></defs>
    <rect width="60" height="60" fill="url(#sf)" />
    <circle cx="30" cy="30" r="21" fill="#fff" opacity=".95" />
    <circle cx="30" cy="30" r="17.5" fill="url(#sf)" />
    <g transform="rotate(45 30 30)"><path d="M30 14l5 16-5 16-5-16z" fill="#fff" /><path d="M30 14l5 16h-10z" fill="#ff3b30" /></g>
  </svg>
);

export const FilesIcon = () => (
  <svg viewBox="0 0 60 60" style={box}>
    <rect width="60" height="60" fill="#fff" />
    <path d="M10 20a3 3 0 0 1 3-3h11l4 4h19a3 3 0 0 1 3 3v21a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3z" fill="#1a8cff" />
    <path d="M10 25h40v18a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3z" fill="#4db2ff" />
  </svg>
);

export const MailIcon = () => (
  <svg viewBox="0 0 60 60" style={box}>
    <defs><linearGradient id="ml" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5ac8fa" /><stop offset="1" stopColor="#0a7cff" /></linearGradient></defs>
    <rect width="60" height="60" fill="url(#ml)" />
    <rect x="11" y="17" width="38" height="26" rx="4" fill="#fff" />
    <path d="M12 20l18 13 18-13" fill="none" stroke="#2f86f6" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);

export const TerminalIcon = () => (
  <svg viewBox="0 0 60 60" style={box}>
    <rect width="60" height="60" fill="#1c1c1e" />
    <path d="M17 22l9 8-9 8" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="30" y1="40" x2="43" y2="40" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />
  </svg>
);

export const GithubIcon = () => <img src="img/icons/github.png" alt="" style={box} draggable={false} />;
