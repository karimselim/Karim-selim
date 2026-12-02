import { user } from "~/configs";
import * as I from "~/components/portfolio/IosIcons";
import IosLockScreen, { IosIsland } from "~/components/portfolio/IosLockScreen";
import { FRAME_BLOCKED, OPEN_NEW_TAB_LABEL } from "~/utils/linkRouter";
import * as V from "~/components/portfolio/IosViews";
import { CasesView, CVView, ContactView } from "~/components/portfolio/Views";
import { profile } from "~/data/content";

type MApp = { id: string; title: string; icon: () => JSX.Element; view?: JSX.Element; light?: boolean; link?: string; navTitle?: string };
const M: MApp[] = [
  { id: "settings", title: "Settings", icon: I.SettingsIcon, view: <V.SettingsView />, light: true, navTitle: "About" },
  { id: "calendar", title: "Calendar", icon: I.CalendarIcon, view: <V.CalendarView />, light: true, navTitle: "Experience" },
  { id: "notes", title: "Notes", icon: I.NotesIcon, view: <V.NotesView />, light: true, navTitle: "Skills" },
  { id: "clock", title: "Clock", icon: I.ClockIcon, view: <V.ClockView /> },
  { id: "github", title: "GitHub", icon: I.GithubIcon, link: "https://github.com/karimselim" },
  { id: "safari", title: "Safari", icon: I.SafariIcon, view: <CasesView />, navTitle: "Case studies" },
  { id: "mail", title: "Mail", icon: I.MailIcon, view: <ContactView />, navTitle: "Contact" },
  { id: "files", title: "Files", icon: I.FilesIcon, view: <CVView />, navTitle: "CV" }
];
const gridIds = ["settings", "calendar", "notes", "clock", "github"];
const dockIds = ["safari", "mail", "files"];

const Clock = () => {
  const [t, setT] = useState(new Date());
  useEffect(() => {
    const i = setInterval(() => setT(new Date()), 10000);
    return () => clearInterval(i);
  }, []);
  return <>{t.toLocaleTimeString([], { hour: "numeric", minute: "2-digit", hour12: false })}</>;
};

const StatusBar = ({ light }: { light?: boolean }) => (
  <div
    className={`flex justify-between items-center px-8 text-[15px] font-semibold ${light ? "text-white" : "text-black/85"}`}
    style={{ paddingTop: "max(env(safe-area-inset-top), 10px)", height: "calc(max(env(safe-area-inset-top), 10px) + 28px)" }}
  >
    <span><Clock /></span>
    <span className="flex gap-1.5 items-center">
      <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5" width="3" height="7" rx="1"/><rect x="10" y="2.5" width="3" height="9.5" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
      <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M1 4.2a10 10 0 0 1 14 0M3.5 7a6.3 6.3 0 0 1 9 0"/><circle cx="8" cy="10" r="1.2" fill="currentColor" stroke="none"/></svg>
      <svg width="26" height="12" viewBox="0 0 26 12"><rect x="0.5" y="0.5" width="22" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".5"/><rect x="2" y="2" width="17" height="8" rx="2" fill="currentColor"/><rect x="24" y="4" width="1.5" height="4" rx=".7" fill="currentColor" opacity=".5"/></svg>
    </span>
  </div>
);

const chips = ["help", "ls", "cd about", "cat bio.txt", "cd ..", "clear"];

export default function Mobile() {
  const [locked, setLocked] = useState(true);
  const [webUrl, setWebUrl] = useState<string | null>(null);
  useEffect(() => {
    const on = (e: Event) => setWebUrl((e as CustomEvent<string>).detail);
    window.addEventListener("phone-web", on);
    return () => window.removeEventListener("phone-web", on);
  }, []);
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
    if (a.link) return setWebUrl(a.link);
    const r = el.getBoundingClientRect();
    setOrigin(`${r.x + r.width / 2}px ${r.y + r.height / 2}px`);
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

  const cur = open ? byId(open) : null;

  return (
    <div className={`fixed inset-0 overflow-hidden ios-wall select-none ${locked ? "" : "ios-home-in"}`} style={{ touchAction: "manipulation" }}>
      {!locked && <IosIsland />}
      <StatusBar light />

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
        <div className="px-4 py-1.5 rounded-full backdrop-blur-xl bg-white/30 text-white text-[13px] flex items-center gap-1.5">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/></svg>
          Search
        </div>
      </div>
      <div className="absolute inset-x-3 rounded-[32px] backdrop-blur-2xl bg-white/30 border border-white/30 px-3 py-3.5 flex justify-around" style={{ bottom: "calc(env(safe-area-inset-bottom) + 14px)" }}>
        {dockIds.map((id) => <Icon key={id} id={id} label={false} />)}
      </div>

      {webUrl && (
        <div className="absolute inset-0 flex flex-col z-[60] overflow-hidden bg-zinc-900" style={{ animation: "appIn .24s ease-out forwards" }}>
          <div className="shrink-0 border-b bg-zinc-900 text-white border-zinc-800">
            <StatusBar light />
            <div className="h-10 flex items-center justify-between px-4">
              <button className="text-sky-400 text-base w-16 text-left" onClick={() => setWebUrl(null)}>‹ Back</button>
              <span className="font-semibold text-sm truncate px-2">{webUrl.replace(/^https?:\/\//, "").split("/")[0]}</span>
              <span className="w-16" />
            </div>
          </div>
          {FRAME_BLOCKED.test(webUrl) ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center px-8 text-white">
              <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="text-zinc-500 mb-4"><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/></svg>
              <div className="text-lg font-semibold">This site can't open inside the app</div>
              <div className="mt-2 text-sm text-zinc-400">{webUrl.replace(/^https?:\/\//, "").split("/")[0]} doesn't allow itself to be shown in a frame.</div>
              <button className="mt-5 px-5 py-2 rounded-full bg-sky-500 text-white text-sm font-medium active:bg-sky-600" onClick={() => window.open(webUrl, "_blank", "noopener")}>{OPEN_NEW_TAB_LABEL}</button>
            </div>
          ) : (
            <iframe src={webUrl} title="web" className="flex-1 w-full bg-white" />
          )}
          <button className="shrink-0 flex items-center justify-center bg-zinc-900" style={{ height: "calc(env(safe-area-inset-bottom) + 22px)" }} onClick={() => setWebUrl(null)} aria-label="Go home">
            <span className="w-32 h-1.5 rounded-full bg-white/80" />
          </button>
        </div>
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
