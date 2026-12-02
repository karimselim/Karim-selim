// iPhone-style status bar for the phone view: live time on the left,
// signal / wifi / battery glyphs on the right. Replaces the macOS menu bar
// under 768px, where desktop menus make no sense.
const MobileStatusBar = () => {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  const hh = now.getHours() % 12 || 12;
  const mm = String(now.getMinutes()).padStart(2, "0");

  return (
    <div
      className="fixed top-0 inset-x-0 z-50 h-8 flex items-center justify-between px-5 text-white text-xs font-semibold pointer-events-none select-none"
      style={{ textShadow: "0 1px 3px rgba(0,0,0,.45)", paddingTop: "env(safe-area-inset-top)" }}
    >
      <span>{`${hh}:${mm}`}</span>
      <span className="flex items-center gap-1.5">
        <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor" aria-hidden="true">
          <rect x="0" y="7" width="3" height="4" rx="0.8" />
          <rect x="4.5" y="5" width="3" height="6" rx="0.8" />
          <rect x="9" y="2.5" width="3" height="8.5" rx="0.8" />
          <rect x="13.5" y="0" width="3" height="11" rx="0.8" />
        </svg>
        <svg width="16" height="11" viewBox="0 0 16 12" fill="currentColor" aria-hidden="true">
          <path d="M8 9.6a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8zM8 5.4c1.5 0 2.9.6 3.9 1.6l-1.3 1.3A3.6 3.6 0 0 0 8 7.4c-1 0-1.9.4-2.6 1L4.1 7A5.5 5.5 0 0 1 8 5.4zM8 1c2.6 0 5 1 6.7 2.7l-1.3 1.3A7.4 7.4 0 0 0 8 3 7.4 7.4 0 0 0 2.6 5L1.3 3.7A9.4 9.4 0 0 1 8 1z" />
        </svg>
        <svg width="25" height="12" viewBox="0 0 25 12" fill="none" aria-hidden="true">
          <rect x="0.5" y="0.5" width="21" height="11" rx="3.2" stroke="currentColor" strokeOpacity="0.45" />
          <rect x="2" y="2" width="16" height="8" rx="1.8" fill="currentColor" />
          <path d="M23 4v4c1-.2 1.8-1 1.8-2S24 4.2 23 4z" fill="currentColor" fillOpacity="0.5" />
        </svg>
      </span>
    </div>
  );
};

export default MobileStatusBar;
