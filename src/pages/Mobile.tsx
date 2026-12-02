import { user } from "~/configs";
import * as I from "~/components/portfolio/IosIcons";
import IosLockScreen, { IosIsland } from "~/components/portfolio/IosLockScreen";
import StatusBar from "~/components/portfolio/IosStatusBar";
import ClockView from "~/components/portfolio/ClockView";
import IosSearch from "~/components/portfolio/IosSearch";
import { NotificationCenter, ControlCenter } from "~/components/portfolio/IosCenters";
import * as V from "~/components/portfolio/IosViews";
import { CasesView, CVView, ContactView } from "~/components/portfolio/Views";
import { profile } from "~/data/content";

type MApp = { id: string; title: string; icon: () => JSX.Element; view?: JSX.Element; light?: boolean; link?: string; navTitle?: string };
const M: MApp[] = [
  { id: "settings", title: "Settings", icon: I.SettingsIcon, view: <V.SettingsView />, light: true, navTitle: "About" },
  { id: "calendar", title: "Calendar", icon: I.CalendarIcon, view: <V.CalendarView />, light: true, navTitle: "Experience" },
  { id: "notes", title: "Notes", icon: I.NotesIcon, view: <V.NotesView />, light: true, navTitle: "Skills" },
  { id: "clock", title: "Clock", icon: I.ClockIcon, view: <ClockView /> },
  { id: "github", title: "GitHub", icon: I.GithubIcon, link: "https://github.com/karimselim" },
  { id: "safari", title: "Safari", icon: I.SafariIcon, view: <CasesView />, light: true, navTitle: "Case studies" },
  { id: "mail", title: "Mail", icon: I.MailIcon, view: <ContactView />, light: true, navTitle: "Contact" },
  { id: "files", title: "Files", icon: I.FilesIcon, view: <CVView />, light: true, navTitle: "CV" }
];
const gridIds = ["settings", "calendar", "notes", "clock", "github"];
const dockIds = ["safari", "mail", "files"];

const chips = ["help", "ls", "cd about", "cat bio.txt", "cd ..", "clear"];

export default function Mobile() {
  const [locked, setLocked] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [center, setCenter] = useState<"" | "notif" | "control">("");
  const [centerDrag, setCenterDrag] = useState(0);
  const centerDragRef = useRef(0);
  const centerStart = useRef<{ y: number; side: "notif" | "control" } | null>(null);
  const [brightness, setBrightness] = useState(100);
  useEffect(() => {
    document.body.classList.toggle("ios-locked", locked);
    if (!locked) window.dispatchEvent(new Event("ios-unlock"));
    return () => document.body.classList.remove("ios-locked");
  }, [locked]);
  const [open, setOpen] = useState<string | null>(null);
  const [origin, setOrigin] = useState("50% 50%");
  const [phase, setPhase] = useState<"in" | "out" | "idle">("idle");
  const sheet = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number; mode: "" | "back" | "home" } | null>(null);

  const byId = (id: string) => M.find((a) => a.id === id)!;
  const launch = (id: string, el: HTMLElement) => {
    const a = byId(id);
    if (a.link) return void window.open(a.link, "_blank", "noreferrer");
    const r = el.getBoundingClientRect();
    setOrigin(`${r.x + r.width / 2}px ${r.y + r.height / 2}px`);
    setOpen(id);
    setPhase("in");
  };
  const launchById = (id: string) => {
    const a = byId(id);
    if (a.link) return void window.open(a.link, "_blank", "noreferrer");
    setOrigin("50% 40%");
    setOpen(id);
    setPhase("in");
  };

  const close = () => {
    setPhase("out");
    setTimeout(() => { setOpen(null); setPhase("idle"); }, 240);
  };

  const onStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    const edgeL = t.clientX < 28;
    const edgeB = t.clientY > window.innerHeight - 36;
    touch.current = { x: t.clientX, y: t.clientY, mode: edgeL ? "back" : edgeB ? "home" : "" };
  };
  const onMove = (e: React.TouchEvent) => {
    const s = touch.current, el = sheet.current;
    if (!s || !s.mode || !el) return;
    const t = e.touches[0];
    el.style.animation = "none";
    if (s.mode === "back") el.style.transform = `translateX(${Math.max(0, t.clientX - s.x)}px)`;
    else { const dy = Math.max(0, s.y - t.clientY); el.style.transform = `translateY(${-dy}px) scale(${1 - Math.min(dy, 300) / 1500})`; el.style.borderRadius = "24px"; }
  };
  const onEnd = (e: React.TouchEvent) => {
    const s = touch.current, el = sheet.current;
    touch.current = null;
    if (!s || !s.mode || !el) return;
    const t = e.changedTouches[0];
    const done = s.mode === "back" ? t.clientX - s.x > 80 : s.y - t.clientY > 70;
    if (done) { el.style.transform = ""; close(); }
    else { el.style.transition = "transform .2s"; el.style.transform = ""; el.style.borderRadius = ""; setTimeout(() => { if (el) el.style.transition = ""; }, 220); }
  };

  const Icon = ({ id, label = true }: { id: string; label?: boolean }) => {
    const a = byId(id);
    return (
      <button className="flex flex-col items-center gap-1.5 w-[76px] active:opacity-70" onClick={(e) => launch(id, e.currentTarget.querySelector("span")!)} aria-label={a.title}>
        <span className="size-[62px] block shadow-[0_2px_8px_rgba(0,0,0,.25)] rounded-[22.37%]"><a.icon /></span>
        {label && <span className="text-[12px] text-white leading-none" style={{ textShadow: "0 1px 3px rgba(0,0,0,.45)" }}>{a.title}</span>}
      </button>
    );
  };

  const onTopDown = (e: React.PointerEvent) => {
    if (open || center || locked) return;
    centerStart.current = { y: e.clientY, side: e.clientX < window.innerWidth / 2 ? "notif" : "control" };
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onTopMove = (e: React.PointerEvent) => {
    if (!centerStart.current) return;
    centerDragRef.current = Math.max(0, e.clientY - centerStart.current.y);
    setCenterDrag(centerDragRef.current);
  };
  const onTopUp = () => {
    const s0 = centerStart.current;
    centerStart.current = null;
    if (!s0) return;
    if (centerDragRef.current > 110) setCenter(s0.side);
    centerDragRef.current = 0;
    setCenterDrag(0);
  };

  const cur = open ? byId(open) : null;

  return (
    <div className={`fixed inset-0 overflow-hidden ios-wall select-none ${locked ? "" : "ios-home-in"}`} style={{ touchAction: "manipulation" }}>
      {!locked && <IosIsland />}
      <StatusBar light />
      {/* top-edge pull zone: left = notifications, right = control center */}
      <div
        className="absolute inset-x-0 top-0 z-[72] touch-none"
        style={{ height: "calc(max(env(safe-area-inset-top), 10px) + 30px)" }}
        onPointerDown={onTopDown}
        onPointerMove={onTopMove}
        onPointerUp={onTopUp}
        onPointerCancel={onTopUp}
      />

      <div className="mx-4 mt-3 rounded-[22px] p-4 backdrop-blur-xl bg-slate-900/30 border border-white/25 text-white shadow-lg">
        <div className="text-[13px] opacity-90">{profile.title} · Cairo</div>
        <div className="text-2xl font-bold -mt-0.5">{user.name}</div>
        <div className="flex gap-6 mt-3">
          {profile.facts.map((f) => (
            <div key={f.label}>
              <div className="text-xl font-bold leading-tight">{f.value}</div>
              <div className="text-[11px] opacity-85">{f.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-y-5 px-3 pt-6 justify-items-center">
        {gridIds.map((id) => <Icon key={id} id={id} />)}
      </div>

      <div className="absolute inset-x-0 flex flex-col items-center" style={{ bottom: "calc(env(safe-area-inset-bottom) + 108px)" }}>
        <button onClick={() => setSearchOpen(true)} aria-label="Search" className="px-4 py-1.5 rounded-full backdrop-blur-xl bg-white/30 text-white text-[13px] flex items-center gap-1.5 active:bg-white/50">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/></svg>
          Search
        </button>
      </div>
      <div className="absolute inset-x-3 rounded-[32px] backdrop-blur-2xl bg-white/30 border border-white/30 px-3 py-3.5 flex justify-around" style={{ bottom: "calc(env(safe-area-inset-bottom) + 14px)" }}>
        {dockIds.map((id) => <Icon key={id} id={id} label={false} />)}
      </div>


      {(center === "notif" || (centerDrag > 0 && centerStart.current?.side === "notif")) && (
        <NotificationCenter dragY={centerDrag} open={center === "notif"} onClose={() => setCenter("")} />
      )}
      {(center === "control" || (centerDrag > 0 && centerStart.current?.side === "control")) && (
        <ControlCenter dragY={centerDrag} open={center === "control"} onClose={() => setCenter("")} brightness={brightness} setBrightness={setBrightness} />
      )}
      {searchOpen && <IosSearch apps={M} onOpenApp={launchById} onClose={() => setSearchOpen(false)} />}
      {brightness < 100 && (
        <div className="absolute inset-0 z-[95] pointer-events-none bg-black" style={{ opacity: ((100 - brightness) / 100) * 0.75 }} />
      )}

      {locked && <IosLockScreen onUnlock={() => setLocked(false)} />}

      {cur && (
        <div
          ref={sheet}
          className={`absolute inset-0 flex flex-col z-50 overflow-hidden ${cur.light ? "bg-[#f2f2f7]" : "bg-zinc-900"}`}
          style={{ transformOrigin: origin, animation: `${phase === "out" ? "appOut" : "appIn"} .24s ease-out forwards` }}
          onTouchStart={onStart}
          onTouchMove={onMove}
          onTouchEnd={onEnd}
        >
          <div className={`shrink-0 border-b ${cur.light ? "bg-[#f2f2f7] text-black border-zinc-300" : "bg-zinc-900 text-white border-zinc-800"}`}>
            <StatusBar light={!cur.light} />
            <div className="h-10 flex items-center justify-between px-4">
              <button className="text-sky-400 text-base w-16 text-left" onClick={close}>‹ Home</button>
              <span className="font-semibold">{cur.navTitle ?? cur.title}</span>
              <span className="w-16" />
            </div>
          </div>
          <div className="flex-1 min-h-0 relative">
            <div className="absolute inset-0 flex flex-col">
              <div className="flex-1 min-h-0 relative">{cur.view}</div>
              {cur.id === "terminal" && (
                <div className="flex gap-2 overflow-x-auto px-3 py-2 bg-zinc-800 shrink-0">
                  {chips.map((c) => (
                    <button
                      key={c}
                      className="px-3 py-1 rounded-full bg-zinc-700 text-sm text-white whitespace-nowrap font-mono"
                      onClick={() => {
                        const input = [...document.querySelectorAll<HTMLInputElement>("input[id^=terminal-input-]")].pop();
                        if (!input) return;
                        const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
                        set.call(input, c);
                        input.dispatchEvent(new Event("input", { bubbles: true }));
                        input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
                      }}
                    >{c}</button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <button className={`shrink-0 flex items-center justify-center ${cur.light ? "bg-[#f2f2f7]" : "bg-zinc-900"}`} style={{ height: "calc(env(safe-area-inset-bottom) + 22px)" }} onClick={close} aria-label="Go home">
            <span className={`w-32 h-1.5 rounded-full ${cur.light ? "bg-black/70" : "bg-white/80"}`} />
          </button>
        </div>
      )}
    </div>
  );
}
