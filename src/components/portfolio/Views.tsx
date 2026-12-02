import { projects, experience, skillGroups, profile } from "~/data/content";
import { Frame, GlassBar, GlassBtn, GlassTabs, Chevron } from "./IosGlass";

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
const fallbackGrad = "linear-gradient(135deg,#334155,#94a3b8)";

// Safari: Favorites grid + Reading List, floating glass address bar like iOS 26
export const CasesView = () => {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const p = projects.find((x) => x.slug === openSlug) ?? null;
  const goBack = () => { setOpenSlug(null); setMenu(false); };
  return (
    <Frame
      bg="#fff"
      light
      scrollId="safari-scroll"
      bar={
        <div className="w-full px-4 flex items-center gap-2.5 relative">
          <GlassBtn light label="Back" className="size-[52px] rounded-full shrink-0" onClick={goBack}><Chevron /></GlassBtn>
          <GlassBar light className="flex-1 h-[52px] rounded-[26px] flex items-center justify-center gap-2 px-4 text-[16px]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6c6c70" strokeWidth="2" strokeLinecap="round"><rect x="4" y="5" width="16" height="14" rx="3" /><path d="M8 10h8M8 14h5" /></svg>
            <span className="truncate">{p ? p.title : "Favorites"}</span>
          </GlassBar>
          <GlassBtn light label="More" className="size-[52px] rounded-full shrink-0" onClick={() => setMenu((v) => !v)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8" /><circle cx="12" cy="12" r="1.8" /><circle cx="19" cy="12" r="1.8" /></svg>
          </GlassBtn>
          {menu && (
            <GlassBar light className="gpop absolute right-4 bottom-[64px] w-[230px] rounded-[22px] py-1.5 text-[16px]">
              <button className="w-full text-left px-4 py-2.5" onClick={goBack}>Favorites</button>
              {p && p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="block px-4 py-2.5 border-t border-zinc-200/70 text-[#007aff]">{l.label}</a>)}
              {!p && projects.map((x) => <button key={x.slug} className="block w-full text-left px-4 py-2.5 border-t border-zinc-200/70" onClick={() => { setOpenSlug(x.slug); setMenu(false); }}>{x.title}</button>)}
            </GlassBar>
          )}
        </div>
      }
    >
      {!p ? (
        <div className="px-5">
          <div className="ios-large-title">Favorites</div>
          <div className="grid grid-cols-4 gap-x-3 gap-y-5 pt-4">
            {projects.map((x) => (
              <button key={x.slug} className="flex flex-col items-center gap-1.5" onClick={() => setOpenSlug(x.slug)}>
                <span className="size-[62px] rounded-[16px] shadow-md flex items-center justify-center p-1.5 text-white text-[9.5px] font-semibold text-center leading-tight" style={{ background: heroGrad[x.slug] ?? fallbackGrad }}>{x.kind}</span>
                <span className="text-[11.5px] text-zinc-700 text-center leading-tight">{x.title}</span>
              </button>
            ))}
          </div>
          <div className="pt-9 text-[22px] font-bold">Reading List</div>
          <div className="pt-3 space-y-3.5">
            {projects.map((x) => (
              <button key={x.slug} className="w-full flex items-center gap-3 text-left" onClick={() => setOpenSlug(x.slug)}>
                <span className="size-11 rounded-xl shrink-0" style={{ background: heroGrad[x.slug] ?? fallbackGrad }} />
                <span className="min-w-0">
                  <span className="block text-[16px] font-medium">{x.title}</span>
                  <span className="block text-[13px] text-zinc-500 line-clamp-1">{x.summary}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="px-5 space-y-4">
          <div className="rounded-[26px] p-5 text-white shadow-lg" style={{ background: heroGrad[p.slug] ?? fallbackGrad }}>
            <div className="text-xs opacity-85">{p.index} · {p.kind}</div>
            <div className="text-[28px] font-bold leading-tight">{p.title}</div>
            <div className="text-[15px] opacity-90 pt-1">{p.summary}</div>
          </div>
          <div className="flex gap-6">
            {p.stats.map((s) => (
              <div key={s.label}>
                <div className="text-[28px] font-bold text-[#007aff]">{s.value}</div>
                <div className="text-xs text-zinc-500 max-w-32">{s.label}</div>
              </div>
            ))}
          </div>
          <p className="text-[16px] text-zinc-700 leading-relaxed">{p.problem}</p>
          <ul className="list-disc ml-5 space-y-1.5 text-[16px] text-zinc-700">{p.tested.map((t) => <li key={t}>{t}</li>)}</ul>
          {p.note && <p className="text-sm text-zinc-500">{p.note}</p>}
          {p.bugs && (
            <div>
              <div className="font-semibold mb-1.5">{p.bugsTitle}</div>
              <ul className="space-y-2">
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
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="px-5 py-2.5 rounded-full bg-[#007aff] text-white text-[15px] font-medium">{l.label}</a>
              ))}
            </div>
          )}
        </div>
      )}
    </Frame>
  );
};

// Mail: large Inbox title, rows with unread dots, glass bottom bar with compose
export const ContactView = () => {
  const rows: { label: string; sub: string; preview: string; href: string }[] = [
    { label: "Email", sub: profile.links.emailText, preview: "Open to QA and QA automation roles - Cairo, remote friendly.", href: profile.links.email },
    { label: "LinkedIn", sub: "linkedin.com/in/karim-selim-qa", preview: "Professional profile - experience, endorsements and recommendations.", href: profile.links.linkedin },
    { label: "GitHub", sub: "github.com/karimselim", preview: "Test suites, automation frameworks and this portfolio's source.", href: profile.links.github }
  ];
  return (
    <Frame
      bg="#fff"
      light
      bar={
        <div className="w-full px-5 flex items-center gap-3">
          <GlassBar light className="flex-1 h-[52px] rounded-[26px] flex items-center justify-center text-[15px] text-zinc-600">Open to QA roles · Cairo, remote friendly</GlassBar>
          <GlassBtn light label="Compose" className="size-[52px] rounded-full shrink-0 text-[#007aff]" href={profile.links.email}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z" /></svg>
          </GlassBtn>
        </div>
      }
    >
      <div className="px-5 pb-2 ios-large-title">Inbox</div>
      <div className="divide-y divide-zinc-200/80 mt-2">
        {rows.map((r) => (
          <a key={r.label} href={r.href} target="_blank" rel="noreferrer" className="flex gap-3 pl-3 pr-5 py-3.5 active:bg-zinc-100">
            <span className="w-3 pt-3"><span className="block size-2.5 rounded-full bg-[#007aff]" /></span>
            <span className="min-w-0 flex-1">
              <span className="flex justify-between gap-3">
                <span className="font-semibold text-[16px]">{r.label}</span>
                <span className="text-[13px] text-zinc-400">Karim Selim</span>
              </span>
              <span className="block text-[15px] truncate">{r.sub}</span>
              <span className="block text-[14px] text-zinc-500 line-clamp-2">{r.preview}</span>
            </span>
          </a>
        ))}
      </div>
    </Frame>
  );
};

type FilesTab = "recents" | "browse";
const FolderIcon = () => (
  <svg width="34" height="28" viewBox="0 0 34 28"><defs><linearGradient id="fld" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6cc2ff" /><stop offset="1" stopColor="#1f8bff" /></linearGradient></defs><path d="M1 6a3.5 3.5 0 0 1 3.5-3.5h7L14.5 6H29.5A3.5 3.5 0 0 1 33 9.5v14A3.5 3.5 0 0 1 29.5 27H4.5A3.5 3.5 0 0 1 1 23.5z" fill="url(#fld)" /><path d="M1.6 10h30.8" stroke="#fff" strokeOpacity=".55" /></svg>
);
const TabIco = ({ d }: { d: string }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);

// Files: glass Recents / Browse bar, blue folders
export const CVView = () => {
  const [tab, setTab] = useState<FilesTab>("browse");
  const [openFolder, setOpenFolder] = useState<string | null>(null);
  const toggle = (n: string) => setOpenFolder((v) => (v === n ? null : n));
  const doc = (
    <>
      <button className="w-full flex items-center gap-3 px-4 py-3 text-left" onClick={() => toggle("CV")} aria-expanded={openFolder === "CV"}>
        <svg width="28" height="34" viewBox="0 0 26 32"><path d="M3 0h14l6 6v23a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3V3a3 3 0 0 1 3-3z" fill="#fff" stroke="#c7c7cc" /><path d="M17 0l6 6h-6z" fill="#d1d1d6" /></svg>
        <div className="min-w-0">
          <div className="text-[16px]">{profile.name} - CV</div>
          <div className="text-[13px] text-zinc-500 line-clamp-2">{profile.title} · {profile.location}</div>
        </div>
      </button>
      {openFolder === "CV" && (
        <div className="px-4 pb-4 pt-1 text-[14px] text-zinc-700 space-y-3">
          <p>{profile.summary}</p>
          <div className="flex gap-4">
            {profile.facts.map((f) => (
              <div key={f.label} className="leading-tight">
                <span className="text-[16px] font-bold">{f.value}</span>
                <span className="text-[11px] text-zinc-500 ml-1">{f.label}</span>
              </div>
            ))}
          </div>
          <div className="space-y-1.5">
            <a href={profile.links.email} className="block text-[#007aff]">{profile.links.emailText}</a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="block text-[#007aff]">linkedin.com/in/karim-selim-qa</a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="block text-[#007aff]">github.com/karimselim</a>
          </div>
        </div>
      )}
    </>
  );
  return (
    <Frame
      bg="#f2f2f7"
      light
      bar={
        <GlassTabs
          light
          accent="#007aff"
          value={tab}
          onChange={setTab}
          items={[
            { id: "recents", label: "Recents", icon: <TabIco d="M12 6v6l4 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z" /> },
            { id: "browse", label: "Browse", icon: <TabIco d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /> }
          ]}
        />
      }
    >
      <div className="px-5 pb-3 ios-large-title">{tab === "browse" ? "Browse" : "Recents"}</div>
      {tab === "recents" ? (
        <div className="px-4"><div className="ios-card">{doc}</div></div>
      ) : (
        <div className="px-4 space-y-4">
          <div className="ios-card divide-y divide-zinc-200/80">
            <button className="w-full flex items-center gap-3 px-4 py-3 text-left" onClick={() => toggle("Experience")}>
              <FolderIcon /><span className="text-[16px]">Experience</span><span className="ml-auto text-zinc-400 text-[14px]">{experience.length}</span>
            </button>
            {openFolder === "Experience" && (
              <div className="px-4 pb-3 text-[14px] text-zinc-700 space-y-3 pt-2">
                {experience.map((e) => (
                  <div key={e.company}>
                    <div className="font-semibold">{e.role}, {e.company}</div>
                    <div className="text-xs text-zinc-500">{e.dates}</div>
                    <ul className="list-disc ml-5 mt-1 space-y-0.5">{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                  </div>
                ))}
              </div>
            )}
            <button className="w-full flex items-center gap-3 px-4 py-3 text-left" onClick={() => toggle("Skills")}>
              <FolderIcon /><span className="text-[16px]">Skills</span><span className="ml-auto text-zinc-400 text-[14px]">{skillGroups.length}</span>
            </button>
            {openFolder === "Skills" && (
              <div className="px-4 pb-3 text-[14px] text-zinc-700 space-y-2 pt-2">
                {skillGroups.map((g) => (
                  <div key={g.title}><div className="font-semibold">{g.title}</div><div>{g.items.join(", ")}</div></div>
                ))}
              </div>
            )}
            {doc}
          </div>
        </div>
      )}
    </Frame>
  );
};
