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
      <img src="img/ui/avatar.jpg" alt="" className="size-16 rounded-full" />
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

// iOS Calendar look: month grid with today circled, events below
export const CalendarView = () => {
  const d = new Date();
  const year = d.getFullYear();
  const month = d.getMonth();
  const first = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);
  return (
    <Page bg="#fff">
      <div className="flex items-baseline justify-between px-1">
        <div className="text-3xl font-bold">{d.toLocaleDateString("en-US", { month: "long" })} <span className="text-zinc-400 font-normal">{year}</span></div>
        <div className="text-red-500 font-semibold">{d.toLocaleDateString("en-US", { weekday: "long" })} {d.getDate()}</div>
      </div>
      <div className="grid grid-cols-7 text-center text-[11px] text-zinc-400 font-semibold">
        {["S", "M", "T", "W", "T", "F", "S"].map((w, i) => <div key={i} className="py-1">{w}</div>)}
      </div>
      <div className="grid grid-cols-7 text-center text-[15px]">
        {cells.map((n, i) => (
          <div key={i} className="py-1.5">
            {n && (
              <span className={`inline-flex size-8 items-center justify-center rounded-full ${n === d.getDate() ? "bg-red-500 text-white font-semibold" : ""}`}>{n}</span>
            )}
          </div>
        ))}
      </div>
      <div className="text-[13px] uppercase text-zinc-500 px-1 pt-2">Experience</div>
      {experience.map((e) => (
        <div key={e.company} className="flex gap-3 px-1">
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

// iOS Notes look: white page, yellow highlights, checklist
export const NotesView = () => (
  <Page bg="#fff">
    <div className="text-right text-[15px] text-[#e6a700] font-medium">Done</div>
    <div className="text-3xl font-bold">Skills</div>
    <div className="text-[13px] text-zinc-400">{new Date().toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" })}</div>
    {skillGroups.map((g) => (
      <div key={g.title} className="space-y-2">
        <div className="text-lg font-bold">
          <mark className="bg-transparent" style={{ backgroundImage: "linear-gradient(transparent 62%, #ffe066 62%)" }}>{g.title}</mark>
        </div>
        <div className="text-sm text-zinc-500 italic">{g.text}</div>
        <ul className="space-y-1.5">
          {g.items.map((i) => (
            <li key={i} className="flex items-start gap-2.5 text-[15px]">
              <span className="mt-1 size-4 rounded-full border-2 border-[#e6a700] shrink-0" />
              {i}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </Page>
);
