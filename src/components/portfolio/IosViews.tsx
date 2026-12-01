import { profile, experience, skillGroups } from "~/data/content";

const Page = ({ bg = "#f2f2f7", children }: { bg?: string; children: React.ReactNode }) => (
  <div className="h-full overflow-y-auto text-black p-4 space-y-4" style={{ background: bg, WebkitOverflowScrolling: "touch" }}>{children}</div>
);
const Group = ({ title, children }: { title?: string; children: React.ReactNode }) => (
  <div>
    {title && <div className="px-4 pb-1 text-[13px] uppercase text-zinc-500">{title}</div>}
    <div className="rounded-xl bg-white divide-y divide-zinc-200 overflow-hidden">{children}</div>
  </div>
);
const Row = ({ k, v }: { k: string; v: string }) => (
  <div className="flex justify-between gap-4 px-4 py-2.5 text-[16px]"><span>{k}</span><span className="text-zinc-500 text-right">{v}</span></div>
);

export const SettingsView = () => (
  <Page>
    <div className="rounded-xl bg-white p-4 flex items-center gap-4">
      <img src="img/ui/avatar.svg" alt="" className="size-16 rounded-full" />
      <div><div className="text-xl font-semibold">{profile.name}</div><div className="text-zinc-500 text-sm">{profile.title}</div></div>
    </div>
    <Group title="About">
      <Row k="Name" v={profile.name} />
      <Row k="Role" v={profile.title} />
      <Row k="Location" v={profile.location} />
      <Row k="Bugs reported" v="300+" />
      <Row k="Test cases" v="393" />
      <Row k="Tests passing in CI" v="68" />
    </Group>
    <Group title="Summary"><div className="px-4 py-3 text-[15px] leading-relaxed">{profile.summary}</div></Group>
  </Page>
);

export const CalendarView = () => {
  const d = new Date();
  return (
    <Page bg="#fff">
      <div>
        <div className="text-red-500 text-sm font-semibold uppercase">{d.toLocaleDateString("en-US", { weekday: "long" })}</div>
        <div className="text-5xl font-light">{d.getDate()} <span className="text-2xl text-zinc-500">{d.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</span></div>
      </div>
      <div className="text-[13px] uppercase text-zinc-500">Experience</div>
      {experience.map((e) => (
        <div key={e.company} className="flex gap-3">
          <div className="w-1 rounded bg-red-500 shrink-0" />
          <div>
            <div className="font-semibold">{e.role}</div>
            <div className="text-sm text-zinc-500">{e.company} · {e.dates}</div>
            <ul className="list-disc ml-5 mt-1 text-sm space-y-0.5">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </div>
      ))}
    </Page>
  );
};

export const NotesView = () => (
  <Page bg="#fffbe6">
    <div className="text-2xl font-bold">Skills</div>
    {skillGroups.map((g) => (
      <div key={g.title}>
        <div className="font-semibold">{g.title}</div>
        <div className="text-sm text-zinc-600 mb-1">{g.text}</div>
        <ul className="list-disc ml-5 text-[15px]">{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
      </div>
    ))}
  </Page>
);

export const ClockView = () => {
  const [t, setT] = useState(new Date());
  useEffect(() => { const i = setInterval(() => setT(new Date()), 1000); return () => clearInterval(i); }, []);
  return (
    <div className="h-full bg-black text-white flex flex-col items-center justify-center gap-2">
      <div className="text-6xl font-light tabular-nums">{t.toLocaleTimeString("en-GB", { timeZone: "Africa/Cairo" })}</div>
      <div className="text-zinc-400">Cairo · {t.toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long" })}</div>
    </div>
  );
};
