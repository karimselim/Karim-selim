import { useEffect, useRef, useState } from "react";
import { TOP, BAR_BOTTOM } from "./IosGlass";
import ClockFace from "./ClockFace";

type Tab = "world" | "alarms" | "stopwatch" | "timers";

const CITIES: { name: string; tz: string; note?: string }[] = [
  { name: "Cairo", tz: "Africa/Cairo", note: "Karim's local time" },
  { name: "London", tz: "Europe/London" },
  { name: "Berlin", tz: "Europe/Berlin" },
  { name: "Dubai", tz: "Asia/Dubai" },
  { name: "New York", tz: "America/New_York" },
  { name: "San Francisco", tz: "America/Los_Angeles" }
];

const fmt2 = (n: number) => String(n).padStart(2, "0");
const timeIn = (tz: string, d: Date) =>
  d.toLocaleTimeString("en-US", { timeZone: tz, hour: "numeric", minute: "2-digit", hour12: true });
const split12 = (h: number, m: number) => ({ t: `${h % 12 === 0 ? 12 : h % 12}:${fmt2(m)}`, p: h < 12 ? "AM" : "PM" });
// whole-hour (or half-hour) offset of a zone from this device's zone, like iOS "Today, +2HRS"
const offsetText = (tz: string, now: Date) => {
  const there = new Date(now.toLocaleString("en-US", { timeZone: tz })).getTime();
  const here = new Date(now.toLocaleString("en-US")).getTime();
  const h = Math.round(((there - here) / 3600000) * 2) / 2;
  const a = Math.abs(h);
  return `${h < 0 ? "-" : "+"}${a}${a === 1 ? "HR" : "HRS"}`;
};
const dayDiff = (tz: string, now: Date) => {
  const there = new Date(now.toLocaleString("en-US", { timeZone: tz }));
  const here = new Date(now.toLocaleString("en-US"));
  const days = there.getDate() === here.getDate() ? 0 : there.getTime() > here.getTime() ? 1 : -1;
  return days === 0 ? "Today" : days > 0 ? "Tomorrow" : "Yesterday";
};

const TabIcon = ({ id, active }: { id: Tab; active: boolean }) => {
  const c = active ? "#ff9f0a" : "currentColor";
  const common = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: 1.7, strokeLinecap: "round" as const };
  if (id === "world")
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M3.5 12h17M12 3.5c2.8 2.3 4.2 5.1 4.2 8.5s-1.4 6.2-4.2 8.5c-2.8-2.3-4.2-5.1-4.2-8.5s1.4-6.2 4.2-8.5z" />
      </svg>
    );
  if (id === "alarms")
    return (
      <svg {...common}>
        <circle cx="12" cy="13" r="7.5" />
        <path d="M12 9.5V13l2.5 2M5 3.5 3 5.5M19 3.5l2 2" />
      </svg>
    );
  if (id === "stopwatch")
    return (
      <svg {...common}>
        <circle cx="12" cy="13.5" r="7" />
        <path d="M12 10v3.5M10 2.5h4M12 2.5v3M18.5 7l1.5-1.5" />
      </svg>
    );
  return (
    <svg {...common}>
      <circle cx="12" cy="13" r="7.5" />
      <path d="M12 13V8.5M9 2.5h6" />
    </svg>
  );
};

const TABS: { id: Tab; label: string }[] = [
  { id: "world", label: "World Clock" },
  { id: "alarms", label: "Alarms" },
  { id: "stopwatch", label: "Stopwatch" },
  { id: "timers", label: "Timers" }
];

interface Alarm { id: number; h: number; m: number; on: boolean; label: string }

const scrollCls = "h-full overflow-y-auto ios-noscroll";
const scrollStyle = { paddingTop: TOP, paddingBottom: "150px", WebkitOverflowScrolling: "touch" as const };

const WorldClock = ({ now }: { now: Date }) => (
  <div className={scrollCls} style={scrollStyle}>
    <div className="px-5 pb-2 text-[34px] font-bold tracking-tight">World Clock</div>
    <div className="flex justify-center px-5 pb-5">
      <div style={{ width: "66%", maxWidth: 240 }}><ClockFace now={now} /></div>
    </div>
    <div className="mx-4 rounded-[26px] overflow-hidden ios-card ios-card-dark">
      {CITIES.map((c, i) => (
        <div key={c.tz} className={`flex items-center justify-between px-5 py-3.5 ${i ? "border-t border-white/8" : ""}`}>
          <div>
            <div className="text-[13px]" style={{ color: "var(--ck-sub)" }}>{c.note ?? `${dayDiff(c.tz, now)}, ${offsetText(c.tz, now)}`}</div>
            <div className="text-[22px]">{c.name}</div>
          </div>
          <div className="tabular-nums leading-none flex items-baseline gap-1.5"><span className="text-[44px] font-extralight">{timeIn(c.tz, now).replace(/ [AP]M$/, "")}</span><span className="text-[20px] font-light text-white/80">{timeIn(c.tz, now).slice(-2)}</span></div>
        </div>
      ))}
    </div>
  </div>
);

const Alarms = ({ now }: { now: Date }) => {
  const [alarms, setAlarms] = useState<Alarm[]>([{ id: 1, h: 9, m: 0, on: false, label: "Alarm" }]);
  const [ringing, setRinging] = useState<Alarm | null>(null);
  const [adding, setAdding] = useState(false);
  const [nh, setNh] = useState("8");
  const [pm, setPm] = useState(false);
  const [nm, setNm] = useState("30");
  const fired = useRef<string>("");

  useEffect(() => {
    if (ringing) return;
    const key = `${now.getHours()}:${now.getMinutes()}:${now.toDateString()}`;
    const hit = alarms.find((a) => a.on && a.h === now.getHours() && a.m === now.getMinutes());
    if (hit && fired.current !== key) {
      fired.current = key;
      setRinging(hit);
    }
  }, [now, alarms, ringing]);

  const add = () => {
    const h = ((parseInt(nh || "12", 10) || 12) % 12) + (pm ? 12 : 0);
    const m = Math.min(59, Math.max(0, parseInt(nm || "0", 10) || 0));
    setAlarms((a) => [...a, { id: Date.now(), h, m, on: true, label: "Alarm" }]);
    setAdding(false);
  };

  const snooze = (a: Alarm) => {
    const t = a.h * 60 + a.m + 9;
    const nh2 = Math.floor(t / 60) % 24;
    const nm2 = t % 60;
    setAlarms((all) => all.map((x) => (x.id === a.id ? { ...x, h: nh2, m: nm2, on: true } : x)));
    setRinging(null);
  };

  return (
    <div className={`${scrollCls} relative`} style={scrollStyle}>
      <div className="px-5 pb-2 flex items-center justify-between">
        <div className="text-[34px] font-bold tracking-tight">Alarms</div>
        <button className="text-[#ff9f0a] text-[30px] leading-none font-light" onClick={() => setAdding((v) => !v)} aria-label="Add alarm">+</button>
      </div>
      {adding && (
        <div className="mx-4 mb-3 rounded-[22px] p-4 flex items-center gap-2 ios-card ios-card-dark">
          <input value={nh} onChange={(e) => setNh(e.target.value.replace(/\D/g, "").slice(0, 2))} inputMode="numeric" className="w-16 bg-white/10 rounded-xl px-3 py-2 text-2xl text-center tabular-nums outline-none" aria-label="Hour" />
          <span className="text-2xl">:</span>
          <input value={nm} onChange={(e) => setNm(e.target.value.replace(/\D/g, "").slice(0, 2))} inputMode="numeric" className="w-16 bg-white/10 rounded-xl px-3 py-2 text-2xl text-center tabular-nums outline-none" aria-label="Minute" />
          <button className="px-3 py-2 rounded-xl bg-white/10 text-lg font-semibold text-[#ff9f0a]" aria-label="AM or PM" onClick={() => setPm((v) => !v)}>{pm ? "PM" : "AM"}</button>
          <button className="ml-auto px-5 py-2 rounded-full bg-[#ff9f0a] text-black font-semibold" onClick={add}>Save</button>
        </div>
      )}
      <div className="mx-4 rounded-[26px] overflow-hidden ios-card ios-card-dark">
        {alarms.map((a, i) => (
          <div key={a.id} className={`flex items-center justify-between px-5 py-3.5 ${i ? "border-t border-white/8" : ""}`}>
            <div>
              <span className={`text-[42px] font-extralight tabular-nums leading-none ${a.on ? "" : "text-white/35"}`}>{split12(a.h, a.m).t}</span><span className={`ml-1 text-[20px] font-light ${a.on ? "" : "text-white/35"}`}>{split12(a.h, a.m).p}</span>
              <span className={`ml-2 text-[14px] ${a.on ? "text-white/55" : "text-white/35"}`}>{a.label}</span>
            </div>
            <button
              aria-label={a.on ? "Disable alarm" : "Enable alarm"}
              onClick={() => setAlarms((all) => all.map((x) => (x.id === a.id ? { ...x, on: !x.on } : x)))}
              className={`w-[52px] h-8 rounded-full relative transition-colors ${a.on ? "bg-[#30d158]" : "bg-white/20"}`}
            >
              <span className={`absolute top-[2px] size-7 rounded-full bg-white shadow transition-all ${a.on ? "left-[22px]" : "left-[2px]"}`} />
            </button>
          </div>
        ))}
      </div>
      {ringing && (
        <div className="clock-d fixed inset-0 z-20 flex flex-col items-center justify-center gap-3" style={{ background: "rgba(0,0,0,.72)", backdropFilter: "blur(28px)", WebkitBackdropFilter: "blur(28px)" }}>
          <div className="text-white/70 text-[15px]">Alarm</div>
          <div className="text-[84px] font-extralight tabular-nums leading-none">{split12(ringing.h, ringing.m).t}<span className="text-[34px] ml-2">{split12(ringing.h, ringing.m).p}</span></div>
          <div className="flex flex-col items-center gap-3 mt-8 w-full px-10">
            <button
              className="w-full py-4 rounded-[30px] text-[19px] font-semibold bg-[#ff9f0a] text-white active:scale-95 transition-transform"
              onClick={() => snooze(ringing)}
            >Snooze</button>
            <button
              className="w-full py-4 rounded-[30px] text-[19px] font-semibold bg-[#3a3a3c] text-white active:scale-95 transition-transform"
              onClick={() => {
                setAlarms((all) => all.map((x) => (x.id === ringing.id ? { ...x, on: false } : x)));
                setRinging(null);
              }}
            >Stop</button>
          </div>
        </div>
      )}
    </div>
  );
};

const Stopwatch = () => {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const startRef = useRef(0);
  const baseRef = useRef(0);

  useEffect(() => {
    if (!running) return;
    startRef.current = performance.now();
    const i = setInterval(() => setElapsed(baseRef.current + (performance.now() - startRef.current)), 33);
    return () => clearInterval(i);
  }, [running]);

  const mins = Math.floor(elapsed / 60000);
  const secs = Math.floor((elapsed % 60000) / 1000);
  const cs = Math.floor((elapsed % 1000) / 10);

  const toggle = () => {
    if (running) { baseRef.current = elapsed; setRunning(false); }
    else setRunning(true);
  };
  const lapOrReset = () => {
    if (running) setLaps((l) => [elapsed, ...l]);
    else { setElapsed(0); baseRef.current = 0; setLaps([]); }
  };

  return (
    <div className={`${scrollCls} flex flex-col`} style={scrollStyle}>
      <div className="pt-8 pb-8 text-center text-[72px] font-extralight tabular-nums leading-none">
        {fmt2(mins)}:{fmt2(secs)}<span className="text-[38px]">.{fmt2(cs)}</span>
      </div>
      <div className="flex justify-between px-8">
        <button onClick={lapOrReset} className="g26 g26-dark size-20 rounded-full text-white text-[15px] active:scale-95 transition-transform">{running ? "Lap" : "Reset"}</button>
        <button onClick={toggle} className={`size-20 rounded-full text-[15px] active:scale-95 transition-transform ${running ? "bg-red-500/25 text-red-400" : "bg-green-500/25 text-green-400"}`}>
          {running ? "Stop" : "Start"}
        </button>
      </div>
      <div className="mt-6 mx-4 rounded-[22px] overflow-hidden ios-card ios-card-dark">
        {laps.map((l, i) => (
          <div key={i} className={`flex justify-between px-6 py-2.5 tabular-nums ${i ? "border-t border-white/8" : ""}`} style={{ color: "var(--ck-sub2)" }}>
            <span>Lap {laps.length - i}</span>
            <span>{fmt2(Math.floor(l / 60000))}:{fmt2(Math.floor((l % 60000) / 1000))}.{fmt2(Math.floor((l % 1000) / 10))}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const Timers = () => {
  const [total, setTotal] = useState(5 * 60);
  const [left, setLeft] = useState(0);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!running) return;
    const i = setInterval(() => {
      setLeft((v) => {
        if (v <= 1) { setRunning(false); setDone(true); return 0; }
        return v - 1;
      });
    }, 1000);
    return () => clearInterval(i);
  }, [running]);

  const pct = left > 0 ? left / total : 0;
  const R = 120;
  const C = 2 * Math.PI * R;

  return (
    <div className={`${scrollCls} flex flex-col items-center`} style={scrollStyle}>
      {left === 0 && !done ? (
        <>
          <div className="text-[34px] font-bold tracking-tight self-start px-5 pb-4">Timers</div>
          <div className="grid grid-cols-3 gap-3 px-5 w-full">
            {[1, 5, 10, 15, 20, 30].map((m) => (
              <button key={m} className="rounded-[22px] ios-card ios-card-dark py-4 text-xl active:scale-95 transition-transform" onClick={() => { setTotal(m * 60); setLeft(m * 60); }}>
                {m}<span className="text-sm text-white/50"> min</span>
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="relative mt-6" style={{ width: 260, height: 260 }}>
            <svg width="260" height="260" viewBox="0 0 260 260" className="-rotate-90">
              <circle cx="130" cy="130" r={R} fill="none" stroke="var(--ck-ring)" strokeWidth="6" />
              <circle cx="130" cy="130" r={R} fill="none" stroke={done ? "#ff453a" : "#ff9f0a"} strokeWidth="6" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - pct)} style={{ transition: "stroke-dashoffset .9s linear" }} />
            </svg>
            <div className="absolute inset-0 flex-center text-6xl font-extralight tabular-nums">
              {done ? "Done" : `${fmt2(Math.floor(left / 3600))}:${fmt2(Math.floor((left % 3600) / 60))}:${fmt2(left % 60)}`.replace(/^00:/, "")}
            </div>
          </div>
          <div className="flex gap-4 mt-8">
            <button className="g26 g26-dark px-8 py-3 rounded-full active:scale-95 transition-transform" onClick={() => { setRunning(false); setLeft(0); setDone(false); }}>Cancel</button>
            {!done && (
              <button className={`px-8 py-3 rounded-full active:scale-95 transition-transform ${running ? "g26 g26-dark" : "bg-[#ff9f0a] text-black font-semibold"}`} onClick={() => setRunning((r) => !r)}>
                {running ? "Pause" : "Resume"}
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default function ClockView() {
  const [cur, setCur] = useState<Tab>("world");
  const [now, setNow] = useState(new Date());
  useEffect(() => { const i = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(i); }, []);

  const dark = useStore((st) => st.dark);
  return (
    <div className={`h-full relative ${dark ? "" : "clock-l"}`} style={{ background: dark ? "#000" : "#f2f2f7", color: dark ? "#fff" : "#000", ["--ck-sub" as string]: dark ? "rgba(255,255,255,.55)" : "rgba(60,60,67,.6)", ["--ck-sub2" as string]: dark ? "rgba(255,255,255,.8)" : "rgba(60,60,67,.85)", ["--ck-ring" as string]: dark ? "rgba(255,255,255,.12)" : "rgba(120,120,128,.2)", ["--ck-sel" as string]: dark ? "rgba(255,255,255,.16)" : "rgba(120,120,128,.18)", ["--ck-tab" as string]: dark ? "rgba(255,255,255,.85)" : "rgba(0,0,0,.8)" }}>
      {cur === "world" && <WorldClock now={now} />}
      {cur === "alarms" && <Alarms now={now} />}
      {cur === "stopwatch" && <Stopwatch />}
      {cur === "timers" && <Timers />}
      <div className="absolute inset-x-0 flex justify-center z-10" style={{ bottom: BAR_BOTTOM }}>
        <div className="g26 g26-dark" style={{ margin: "0 18px", width: "calc(100% - 36px)", borderRadius: 34, padding: 6, display: "flex" }}>
          {TABS.map((it) => {
            const on = cur === it.id;
            return (
              <button key={it.id} aria-label={it.label} aria-pressed={on} onClick={() => setCur(it.id)} style={{ flex: 1, height: 58, borderRadius: 28, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 3, background: on ? "var(--ck-sel)" : "transparent", color: on ? "#ff9f0a" : "var(--ck-tab)", fontSize: 10.5, fontWeight: 600, transition: "background .2s, color .2s", WebkitTapHighlightColor: "transparent" }}>
                <TabIcon id={it.id} active={on} />
                <span style={{ whiteSpace: "nowrap" }}>{it.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
