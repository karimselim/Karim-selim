// Phone status bar. Uses real device data where the browser exposes it:
// Battery Status API (Chrome/Android; not exposed by iOS Safari) and
// navigator.connection (network type). Falls back to a plain icon when
// the data isn't available - never fakes a value.
const Clock = () => {
  const [t, setT] = useState(new Date());
  useEffect(() => {
    const i = setInterval(() => setT(new Date()), 10000);
    return () => clearInterval(i);
  }, []);
  return <>{t.toLocaleTimeString([], { hour: "numeric", minute: "2-digit", hour12: false })}</>;
};

interface BatteryState { level: number; charging: boolean }

const useBattery = (): BatteryState | null => {
  const [batt, setBatt] = useState<BatteryState | null>(null);
  useEffect(() => {
    let alive = true;
    const nav = navigator as Navigator & { getBattery?: () => Promise<{ level: number; charging: boolean; addEventListener: (t: string, f: () => void) => void }> };
    if (!nav.getBattery) return;
    nav.getBattery()
      .then((bat) => {
        if (!alive) return;
        const up = () => setBatt({ level: Math.round(bat.level * 100), charging: bat.charging });
        up();
        bat.addEventListener("levelchange", up);
        bat.addEventListener("chargingchange", up);
      })
      .catch(() => {});
    return () => { alive = false; };
  }, []);
  return batt;
};

const useNetworkLabel = (): string | null => {
  const [label, setLabel] = useState<string | null>(null);
  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { effectiveType?: string; addEventListener?: (t: string, f: () => void) => void } }).connection;
    if (!conn?.effectiveType) return;
    const up = () => setLabel(conn.effectiveType === "4g" ? "4G" : conn.effectiveType === "3g" ? "3G" : conn.effectiveType === "2g" || conn.effectiveType === "slow-2g" ? "E" : null);
    up();
    conn.addEventListener?.("change", up);
    return () => conn.addEventListener?.("change", up);
  }, []);
  return label;
};

const StatusBar = ({ light }: { light?: boolean }) => {
  const battery = useBattery();
  const net = useNetworkLabel();
  return (
    <div
      className={`flex justify-between items-center px-8 text-[15px] font-semibold ${light ? "text-white" : "text-black/85"}`}
      style={{ paddingTop: "max(env(safe-area-inset-top), 10px)", height: "calc(max(env(safe-area-inset-top), 10px) + 28px)" }}
    >
      <span><Clock /></span>
      <span className="flex gap-1 items-center text-[13px]">
        <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5" width="3" height="7" rx="1"/><rect x="10" y="2.5" width="3" height="9.5" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
        {net && <span className="text-[12px] font-semibold">{net}</span>}
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M1 4.2a10 10 0 0 1 14 0M3.5 7a6.3 6.3 0 0 1 9 0"/><circle cx="8" cy="10" r="1.2" fill="currentColor" stroke="none"/></svg>
        {battery ? (
          <span className="flex items-center gap-1">
            <span className="text-[12px] font-normal tabular-nums">{battery.level}%</span>
            <svg width="26" height="12" viewBox="0 0 26 12">
              <rect x="0.5" y="0.5" width="22" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".5"/>
              <rect x="2" y="2" width={Math.max(2, 17 * (battery.level / 100))} height="8" rx="2" fill="currentColor"/>
              <rect x="24" y="4" width="1.5" height="4" rx=".7" fill="currentColor" opacity=".5"/>
              {battery.charging && <path d="M13.6 2.5 10.8 7h2l-1.4 4 4.3-5.5h-2.2z" fill="currentColor" />}
            </svg>
          </span>
        ) : (
          <svg width="26" height="12" viewBox="0 0 26 12"><rect x="0.5" y="0.5" width="22" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".5"/><rect x="2" y="2" width="17" height="8" rx="2" fill="currentColor"/><rect x="24" y="4" width="1.5" height="4" rx=".7" fill="currentColor" opacity=".5"/></svg>
        )}
      </span>
    </div>
  );
};

export default StatusBar;
