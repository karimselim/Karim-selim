import { projects, experience, skillGroups, profile } from "~/data/content";

const sev: Record<string, string> = {
  Critical: "bg-red-600",
  High: "bg-orange-500",
  Medium: "bg-yellow-500 text-black",
  Low: "bg-zinc-500"
};

const heroGrad: Record<string, string> = {
  "vendure-testing": "linear-gradient(135deg,#0c4a6e,#0ea5e9)",
  mosdev: "linear-gradient(135deg,#4c1d95,#a78bfa)",
  "again-please": "linear-gradient(135deg,#134e4a,#2dd4bf)",
  "coffee-nation": "linear-gradient(135deg,#78350f,#d97706)"
};

const Chip = ({ children }: { children: React.ReactNode }) => (
  <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-600">{children}</span>
);

// Safari look: white start page, Favorites grid, case opens like a page
export const CasesView = () => {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const p = projects.find((x) => x.slug === openSlug) ?? null;
  return (
    <div className="h-full overflow-y-auto bg-white text-black p-5 select-text" style={{ WebkitOverflowScrolling: "touch" }}>
      {!p ? (
        <>
          <div className="text-3xl font-bold pb-1">Favorites</div>
          <div className="grid grid-cols-3 gap-4 pt-3">
            {projects.map((x) => (
              <button key={x.slug} className="flex flex-col items-center gap-1.5" onClick={() => setOpenSlug(x.slug)}>
                <span className="size-[64px] rounded-2xl shadow-md flex items-end justify-center pb-1.5 text-white text-[11px] font-semibold text-center leading-tight px-1" style={{ background: heroGrad[x.slug] ?? "linear-gradient(135deg,#334155,#94a3b8)" }}>
                  {x.kind}
                </span>
                <span className="text-[12px] text-zinc-700 text-center leading-tight">{x.title}</span>
              </button>
            ))}
          </div>
          <div className="pt-8 text-3xl font-bold">Reading List</div>
          <div className="pt-3 space-y-3">
            {projects.map((x) => (
              <button key={x.slug} className="w-full flex items-center gap-3 text-left" onClick={() => setOpenSlug(x.slug)}>
                <span className="size-10 rounded-lg shrink-0" style={{ background: heroGrad[x.slug] ?? "linear-gradient(135deg,#334155,#94a3b8)" }} />
                <span>
                  <span className="block text-[15px] font-medium">{x.title}</span>
                  <span className="block text-[13px] text-zinc-500 line-clamp-1">{x.summary}</span>
                </span>
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="space-y-4">
          <button className="text-[#007aff] text-[15px]" onClick={() => setOpenSlug(null)}>‹ Favorites</button>
          <div className="rounded-2xl p-5 text-white shadow-lg" style={{ background: heroGrad[p.slug] ?? "linear-gradient(135deg,#334155,#94a3b8)" }}>
            <div className="text-xs opacity-85">{p.index} · {p.kind}</div>
            <div className="text-2xl font-bold">{p.title}</div>
            <div className="text-sm opacity-90">{p.summary}</div>
          </div>
          <div className="flex gap-5">
            {p.stats.map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-bold text-[#007aff]">{s.value}</div>
                <div className="text-xs text-zinc-500 max-w-32">{s.label}</div>
              </div>
            ))}
          </div>
          <p className="text-[15px] text-zinc-700">{p.problem}</p>
          <ul className="list-disc ml-5 space-y-1 text-[15px] text-zinc-700">{p.tested.map((t) => <li key={t}>{t}</li>)}</ul>
          {p.note && <p className="text-sm text-zinc-500">{p.note}</p>}
          {p.bugs && (
            <div>
              <div className="font-semibold mb-1.5">{p.bugsTitle}</div>
              <ul className="space-y-1.5">
                {p.bugs.map((b) => (
                  <li key={b.title} className="flex gap-2 items-start text-[15px]">
                    <span className={`text-[10px] px-1.5 py-0.5 rounded shrink-0 mt-0.5 text-white ${sev[b.severity]}`}>{b.severity}</span>
                    <span>{b.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {p.links.length > 0 && (
            <div className="flex flex-wrap gap-3 pb-4">
              {p.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-full bg-[#007aff] text-white text-sm font-medium">{l.label}</a>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// Mail look: inbox rows for each contact channel
export const ContactView = () => {
  const rows: { label: string; sub: string; preview: string; href: string }[] = [
    { label: "Email", sub: profile.links.emailText, preview: "Open to QA and QA automation roles - Cairo, remote friendly.", href: profile.links.email },
    { label: "LinkedIn", sub: "linkedin.com/in/karim-selim-qa", preview: "Professional profile - experience, endorsements and recommendations.", href: profile.links.linkedin },
    { label: "GitHub", sub: "github.com/karimselim", preview: "Test suites, automation frameworks and this portfolio's source.", href: profile.links.github }
  ];
  return (
    <div className="h-full overflow-y-auto bg-white text-black select-text" style={{ WebkitOverflowScrolling: "touch" }}>
      <div className="px-5 pt-3 pb-2 text-3xl font-bold">Inbox</div>
      <div className="px-5 pb-2 text-[13px] text-zinc-500">Open to QA and QA automation roles. Cairo, remote friendly.</div>
      <div className="divide-y divide-zinc-200 border-t border-zinc-200">
        {rows.map((r) => (
          <a key={r.label} href={r.href} target="_blank" rel="noreferrer" className="flex gap-3 px-5 py-3.5 active:bg-zinc-100">
            <span className="size-10 rounded-full bg-[#007aff] text-white flex items-center justify-center font-semibold shrink-0">KS</span>
            <span className="min-w-0">
              <span className="flex justify-between gap-3">
                <span className="font-semibold">{r.label}</span>
                <span className="text-[13px] text-zinc-400">›</span>
              </span>
              <span className="block text-[14px] text-[#007aff] truncate">{r.sub}</span>
              <span className="block text-[14px] text-zinc-500 line-clamp-1">{r.preview}</span>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
};

// Files look: browse list with folders and a document
export const CVView = () => {
  const [openFolder, setOpenFolder] = useState<string | null>(null);
  const Folder = ({ name, count, children }: { name: string; count: number; children: React.ReactNode }) => (
    <div className="border-b border-zinc-200">
      <button className="w-full flex items-center gap-3 px-5 py-3 active:bg-zinc-100" onClick={() => setOpenFolder((v) => (v === name ? null : name))}>
        <svg width="30" height="24" viewBox="0 0 30 24"><path d="M1 5a3 3 0 0 1 3-3h6l2.5 3H26a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3z" fill="#4db2ff" /></svg>
        <span className="text-[16px]">{name}</span>
        <span className="ml-auto text-[14px] text-zinc-400">{count}</span>
        <span className="text-zinc-400">{openFolder === name ? "▾" : "›"}</span>
      </button>
      {openFolder === name && <div className="px-5 pb-4 text-[14px] text-zinc-700">{children}</div>}
    </div>
  );
  return (
    <div className="h-full overflow-y-auto bg-[#f2f2f7] text-black select-text" style={{ WebkitOverflowScrolling: "touch" }}>
      <div className="px-5 pt-3 pb-1 text-3xl font-bold">Browse</div>
      <div className="px-5 pb-3 text-[13px] text-zinc-500">On My iPhone · CV</div>
      <div className="bg-white border-y border-zinc-200">
        <Folder name="Experience" count={experience.length}>
          {experience.map((e) => (
            <div key={e.company} className="py-2">
              <div className="font-semibold">{e.role}, {e.company}</div>
              <div className="text-xs text-zinc-500">{e.dates}</div>
              <ul className="list-disc ml-5 mt-1 space-y-0.5">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          ))}
        </Folder>
        <Folder name="Skills" count={skillGroups.length}>
          {skillGroups.map((g) => (
            <div key={g.title} className="py-2">
              <div className="font-semibold">{g.title}</div>
              <div>{g.items.join(", ")}</div>
            </div>
          ))}
        </Folder>
        <div className="flex items-center gap-3 px-5 py-3">
          <svg width="26" height="32" viewBox="0 0 26 32"><path d="M3 0h14l6 6v23a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3V3a3 3 0 0 1 3-3z" fill="#fff" stroke="#c7c7cc" /><path d="M17 0l6 6h-6z" fill="#c7c7cc" /></svg>
          <div>
            <div className="text-[16px]">{profile.name} - {profile.title}</div>
            <div className="text-[13px] text-zinc-500">{profile.location} · {profile.summary}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
