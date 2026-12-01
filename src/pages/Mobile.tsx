import { apps, wallpapers, user } from "~/configs";

const homeIds = ["about", "cases", "experience", "skills", "cv", "contact", "terminal", "github"];
const dockIds = ["contact", "cases", "cv", "terminal"];

const Clock = () => {
  const [t, setT] = useState(new Date());
  useEffect(() => {
    const i = setInterval(() => setT(new Date()), 15000);
    return () => clearInterval(i);
  }, []);
  return <>{t.toLocaleTimeString([], { hour: "numeric", minute: "2-digit", hour12: false })}</>;
};

const StatusBar = ({ dark }: { dark?: boolean }) => (
  <div className={`flex justify-between items-center px-7 pt-2 h-11 text-sm font-semibold ${dark ? "text-white" : "text-white"}`}>
    <span><Clock /></span>
    <span className="flex gap-1.5 items-center text-xs">
      <span>5G</span>
      <span className="inline-block w-6 h-3 rounded-sm border border-white/80 relative"><span className="absolute inset-0.5 right-1.5 bg-white rounded-[1px]" /></span>
    </span>
  </div>
);

export default function Mobile() {
  const [open, setOpen] = useState<string | null>(null);
  const [closing, setClosing] = useState(false);
  const dark = useStore((s) => s.dark);

  const byId = (id: string) => apps.find((a) => a.id === id)!;
  const launch = (id: string) => {
    const a = byId(id);
    if (a.link) window.open(a.link, "_blank", "noreferrer");
    else setOpen(id);
  };
  const close = () => {
    setClosing(true);
    setTimeout(() => { setOpen(null); setClosing(false); }, 260);
  };

  const Icon = ({ id, label = true }: { id: string; label?: boolean }) => {
    const a = byId(id);
    return (
      <button className="flex flex-col items-center gap-1 w-18" onClick={() => launch(id)} aria-label={a.title}>
        <img src={a.img} alt="" className="size-15 rounded-[14px] shadow-lg" draggable={false} />
        {label && <span className="text-[11px] text-white drop-shadow">{a.title}</span>}
      </button>
    );
  };

  const cur = open ? byId(open) : null;

  return (
    <div
      className="fixed inset-0 overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${dark ? wallpapers.night : wallpapers.day})` }}
    >
      <StatusBar />
      <div className="px-6 pt-6 text-white drop-shadow">
        <div className="text-3xl font-bold">{user.name}</div>
        <div className="text-sm opacity-90">QA Engineer · Cairo</div>
      </div>
      <div className="grid grid-cols-4 gap-y-6 px-4 pt-8 justify-items-center">
        {homeIds.map((id) => <Icon key={id} id={id} />)}
      </div>

      <div className="absolute bottom-6 inset-x-3 rounded-[28px] backdrop-blur-2xl bg-white/25 px-3 py-3 flex justify-around">
        {dockIds.map((id) => <Icon key={id} id={id} label={false} />)}
      </div>
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 rounded-full bg-white/90" />

      {cur && (
        <div
          className="absolute inset-0 bg-zinc-900 flex flex-col z-50"
          style={{
            animation: `${closing ? "sheetOut" : "sheetIn"} 0.26s ease-out forwards`,
            borderRadius: "0"
          }}
        >
          <div className="h-11 flex items-end justify-between px-4 pb-2 bg-zinc-900 text-white border-b border-zinc-800">
            <button className="text-sky-400 text-base" onClick={close}>‹ Home</button>
            <span className="font-semibold">{cur.title}</span>
            <span className="w-12" />
          </div>
          <div className="flex-1 min-h-0 relative">{cur.content}</div>
          <button className="h-7 flex items-center justify-center bg-zinc-900" onClick={close} aria-label="Home">
            <span className="w-32 h-1.5 rounded-full bg-white/80" />
          </button>
        </div>
      )}
    </div>
  );
}
