// App icons: redrawn iOS 26 (Liquid Glass) icon pack "iOS26 iCON" by @sanwenyu,
// Figma Community file 1514543151899407171, free for personal projects. Exported as
// PNG from the agent-owned Figma copy; not Apple's artwork.
// GitHub mark path (c) GitHub, via Simple Icons (CC0): github.com/simple-icons/simple-icons
const box = { width: "100%", height: "100%", display: "block", borderRadius: "22.37%" } as const;

const pack = (name: string, alt: string) => () => (
  <img src={`/img/ios26/${name}.png`} alt={alt} style={box} draggable={false} />
);

export const SettingsIcon = pack("settings", "Settings");
export const CalendarIcon = pack("calendar", "Calendar");
export const NotesIcon = pack("notes", "Notes");
export const ClockIcon = pack("clock", "Clock");
export const SafariIcon = pack("safari", "Safari");
export const FilesIcon = pack("files", "Files");
export const MailIcon = pack("mail", "Mail");

const GlassEdge = () => (
  <rect x="1" y="1" width="58" height="58" rx="13.4" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.2" />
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
