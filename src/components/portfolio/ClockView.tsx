import { useEffect, useRef, useState } from "react";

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
  d.toLocaleTimeString("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit" });
const dayDiff = (tz: string, now: Date) => {
  const there = new Date(now.toLocaleString("en-US", { timeZone: tz }));
  const here = new Date(now.toLocaleString("en-US"));
  const days = Math.round((there.getTime() - here.getTime()) / 86400000);
  return days === 0 ? "Today" : days > 0 ? "Tomorrow" : "Yesterday";
};

const TabIcon = ({ tab, active }: { tab: Tab; active: boolean }) => {
  const c = active ? "#ff9500" : "#8e8e93";
  const common = { width: 26, height: 26, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: 1.7, strokeLinecap: "round" as const };
  if (tab === "world")
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M3.5 12h17M12 3.5c2.8 2.3 4.2 5.1 4.2 8.5s-1.4 6.2-4.2 8.5c-2.8-2.3-4.2-5.1-4.2-8.5s1.4-6.2 4.2-8.5z" />
      </svg>
    );
  if (tab === "alarms")
    return (
      <svg {...common}>
        <circle cx="12" cy="13" r="7.5" />
        <path d="M12 9.5V13l2.5 2M5 3.5 3 5.5M19 3.5l2 2" />
      </svg>
    );
  if (tab === "stopwatch")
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

interface Alarm { id: number; h: number; m: number; on: boolean; label: string }

const WorldClock = ({ now }: { now: Date }) => (
  <div className="flex-1 overflow-y-auto" style={{ WebkitOverflowScrolling: "touch" }}>
    <div className="px-5 pt-2 pb-1 text-3xl font-semibold">World Clock</div>
    <div className="divide-y divide-zinc-800">
      {CITIES.map((c) => (
        <div key={c.tz} className="flex items-center justify-between px-5 py-3.5">
          <div>
            <div className="text-zinc-500 text-[13px]">{c.note ?? dayDiff(c.tz, now)}</div>
            <div className="text-2xl">{c.name}</div>
          </div>
          <div className="text-5xl font-extralight tabular-nums">{timeIn(c.tz, now)}</div>
        </div>
      ))}
    </div>
  </div>
);

const Alarms = ({ now }: { now: Date }) => {
  const [alarms, setAlarms] = useState<Alarm[]>([{ id: 1, h: 9, m: 0, on: false, label: "Alarm" }]);
  const [ringing, setRinging] = useState<Alarm | null>(null);
  const [adding, setAdding] = useState(false);
  const [nh, setNh] = useState("08");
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
    const h = Math.min(23, Math.max(0, parseInt(nh || "0", 10) || 0));
    const m = Math.min(59, Math.max(0, parseInt(nm || "0", 10) || 0));
    setAlarms((a) => [...a, { id: Date.now(), h, m, on: true, label: "Alarm" }]);
    setAdding(false);
  };

  return (
    <div className="flex-1 overflow-y-auto relative" style={{ WebkitOverflowScrolling: "touch" }}>
      <div className="px-5 pt-2 pb-1 flex items-center justify-between">
        <div className="text-3xl font-semibold">Alarms</div>
        <button className="text-[#ff9500] text-3xl leading-none" onClick={() => setAdding((v) => !v)} aria-label="Add alarm">+</button>
      </div>
      {adding && (
        <div className="mx-5 mb-3 rounded-xl bg-zinc-900 border border-zinc-800 p-4 flex items-center gap-2">
          <input value={nh} onChange={(e) => setNh(e.target.value.replace(/\D/g, "").slice(0, 2))} inputMode="numeric" className="w-16 bg-zinc-800 rounded-lg px-3 py-2 text-2xl text-center tabular-nums outline-none" aria-label="Hour" />
          <span className="text-2xl">:</span>
          <input value={nm} onChange={(e) => setNm(e.target.value.replace(/\D/g, "").slice(0, 2))} inputMode="numeric" className="w-16 bg-zinc-800 rounded-lg px-3 py-2 text-2xl text-center tabular-nums outline-none" aria-label="Minute" />
          <button className="ml-auto px-4 py-2 rounded-full bg-[#ff9500] text-black font-semibold" onClick={add}>Save</button>
        </div>
      )}
      <div className="divide-y divide-zinc-800">
        {alarms.map((a) => (
          <div key={a.id} className="flex items-center justify-between px-5 py-4">
            <div>
              <span className={`text-4xl font-extralight tabular-nums ${a.on ? "" : "text-zinc-600"}`}>{fmt2(a.h)}:{fmt2(a.m)}</span>
              <span className={`ml-2 text-sm ${a.on ? "text-zinc-400" : "text-zinc-600"}`}>{a.label}</span>
            </div>
            <button
              aria-label={a.on ? "Disable alarm" : "Enable alarm"}
              onClick={() => setAlarms((all) => all.map((x) => (x.id === a.id ? { ...x, on: !x.on } : x)))}
              className={`w-12 h-7 rounded-full relative transition-colors ${a.on ? "bg-green-500" : "bg-zinc-700"}`}
            >
              <span className={`absolute top-0.5 size-6 rounded-full bg-white transition-all ${a.on ? "left-[22px]" : "left-0.5"}`} />
            </button>
          </div>
        ))}
      </div>
      {ringing && (
        <div className="absolute inset-0 z-10 bg-black/85 backdrop-blur flex flex-col items-center justify-center gap-6">
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#ff9500" strokeWidth="1.5" strokeLinecap="round" className="animate-pulse">
            <circle cx="12" cy="13" r="7.5" /><path d="M12 9.5V13l2.5 2M5 3.5 3 5.5M19 3.5l2 2" />
          </svg>
          <div className="text-5xl font-extralight tabular-nums">{fmt2(ringing.h)}:{fmt2(ringing.m)}</div>
          <div className="text-zinc-400">Alarm</div>
          <button
            className="mt-2 px-10 py-3 rounded-full bg-[#ff9500] text-black text-lg font-semibold"
            onClick={() => {
              setAlarms((all) => all.map((x) => (x.id === ringing.id ? { ...x, on: false } : x)));
              setRinging(null);
            }}
          >Stop</button>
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
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="pt-10 pb-8 text-center text-7xl font-extralight tabular-nums">
        {fmt2(mins)}:{fmt2(secs)}<span className="text-4xl">.{fmt2(cs)}</span>
      </div>
      <div className="flex justify-between px-8">
        <button onClick={lapOrReset} className="size-20 rounded-full bg-zinc-800 text-white text-[15px]">{running ? "Lap" : "Reset"}</button>
        <button onClick={toggle} className={`size-20 rounded-full text-[15px] ${running ? "bg-red-500/20 text-red-400" : "bg-green-500/20 text-green-400"}`}>
          {running ? "Stop" : "Start"}
        </button>
      </div>
      <div className="flex-1 overflow-y-auto mt-6 divide-y divide-zinc-800 border-t border-zinc-800" style={{ WebkitOverflowScrolling: "touch" }}>
        {laps.map((l, i) => (
          <div key={i} className="flex justify-between px-6 py-2.5 text-zinc-300 tabular-nums">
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
    <div className="flex-1 flex flex-col items-center overflow-y-auto pt-6" style={{ WebkitOverflowScrolling: "touch" }}>
      {left === 0 && !done ? (
        <>
          <div className="text-3xl font-semibold self-start px-5 pb-3">Timers</div>
          <div className="grid grid-cols-3 gap-3 px-6">
            {[1, 5, 10, 15, 20, 30].map((m) => (
              <button key={m} className="rounded-2xl bg-zinc-900 border border-zinc-800 py-4 text-xl" onClick={() => { setTotal(m * 60); setLeft(m * 60); }}>
                {m}<span className="text-sm text-zinc-500"> min</span>
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="relative mt-4" style={{ width: 260, height: 260 }}>
            <svg width="260" height="260" viewBox="0 0 260 260" className="-rotate-90">
              <circle cx="130" cy="130" r={R} fill="none" stroke="#2c2c2e" strokeWidth="6" />
              <circle cx="130" cy="130" r={R} fill="none" stroke={done ? "#ff3b30" : "#ff9500"} strokeWidth="6" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - pct)} style={{ transition: "stroke-dashoffset .9s linear" }} />
            </svg>
            <div className="absolute inset-0 flex-center text-6xl font-extralight tabular-nums">
              {done ? "Done" : `${fmt2(Math.floor(left / 3600))}:${fmt2(Math.floor((left % 3600) / 60))}:${fmt2(left % 60)}`.replace(/^00:/, "")}
            </div>
          </div>
          <div className="flex gap-6 mt-8">
            <button className="px-8 py-3 rounded-full bg-zinc-800" onClick={() => { setRunning(false); setLeft(0); setDone(false); }}>Cancel</button>
            {!done && (
              <button className={`px-8 py-3 rounded-full ${running ? "bg-zinc-800" : "bg-[#ff9500] text-black font-semibold"}`} onClick={() => setRunning((r) => !r)}>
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
  const [tab, setTab] = useState<Tab>("world");
  const [now, setNow] = useState(new Date());
  useEffect(() => { const i = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(i); }, []);

  return (
    <div className="h-full bg-black text-white flex flex-col">
      {tab === "world" && <WorldClock now={now} />}
      {tab === "alarms" && <Alarms now={now} />}
      {tab === "stopwatch" && <Stopwatch />}
      {tab === "timers" && <Timers />}
      <div className="shrink-0 grid grid-cols-4 border-t border-zinc-800 bg-[#111]/95 pt-2 pb-1">
        {(["world", "alarms", "stopwatch", "timers"] as Tab[]).map((t) => (
          <button key={t} className="flex flex-col items-center gap-0.5" onClick={() => setTab(t)}>
            <TabIcon tab={t} active={tab === t} />
            <span className={`text-[10px] capitalize ${tab === t ? "text-[#ff9500]" : "text-zinc-500"}`}>{t === "world" ? "World Clock" : t}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
