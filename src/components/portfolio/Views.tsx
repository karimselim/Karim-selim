import { projects, experience, skillGroups, profile } from "~/data/content";
import { openPhoneWeb } from "~/utils/linkRouter";

const sev: Record<string, string> = {
  Critical: "bg-red-600",
  High: "bg-orange-500",
  Medium: "bg-yellow-500 text-black",
  Low: "bg-zinc-500"
};

const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div className="h-full overflow-y-auto bg-zinc-900 text-zinc-100 p-5 sm:p-6 select-text" style={{ WebkitOverflowScrolling: "touch" }}>
    <div className="max-w-2xl mx-auto space-y-5">{children}</div>
  </div>
);

const H = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-2xl font-bold tracking-tight">{children}</h2>
);

const Chip = ({ children }: { children: React.ReactNode }) => (
  <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-300">{children}</span>
);

export const AboutView = () => (
  <Wrap>
    <div className="flex items-center gap-4">
      <img src="img/ui/avatar.jpg" alt="" className="size-20 rounded-full" />
      <div>
        <H>{profile.name}</H>
        <div className="text-zinc-400">
          {profile.title} · {profile.location}
        </div>
      </div>
    </div>
    <p className="text-zinc-300 leading-relaxed">{profile.summary}</p>
    <div className="grid grid-cols-3 gap-3">
      {profile.facts.map((f) => (
        <div key={f.label} className="rounded-xl bg-zinc-800 p-3 text-center">
          <div className="text-2xl font-bold text-sky-400">{f.value}</div>
          <div className="text-xs text-zinc-400">{f.label}</div>
        </div>
      ))}
    </div>
    <p className="text-sm text-zinc-500">
      Tip: open Safari for the case studies, or Files for the CV.
    </p>
  </Wrap>
);

export const CasesView = () => (
  <Wrap>
    <H>Case studies</H>
    {projects.map((p) => (
      <details key={p.slug} className="rounded-xl bg-zinc-800/70 border border-zinc-700/60 p-4 group">
        <summary className="cursor-pointer list-none">
          <div className="text-xs text-sky-400">{p.index} · {p.kind}</div>
          <div className="text-lg font-semibold">{p.title}</div>
          <div className="text-sm text-zinc-400">{p.summary}</div>
          <div className="flex flex-wrap gap-1.5 mt-2">{p.chips.map((c) => <Chip key={c}>{c}</Chip>)}</div>
        </summary>
        <div className="mt-4 space-y-3 text-sm text-zinc-300">
          <div className="flex gap-4">
            {p.stats.map((s) => (
              <div key={s.label}>
                <div className="text-xl font-bold text-sky-400">{s.value}</div>
                <div className="text-xs text-zinc-400 max-w-32">{s.label}</div>
              </div>
            ))}
          </div>
          <p>{p.problem}</p>
          <ul className="list-disc ml-5 space-y-1">{p.tested.map((t) => <li key={t}>{t}</li>)}</ul>
          {p.note && <p className="text-zinc-400">{p.note}</p>}
          {p.bugs && (
            <div>
              <div className="font-semibold mb-1">{p.bugsTitle}</div>
              <ul className="space-y-1">
                {p.bugs.map((b) => (
                  <li key={b.title} className="flex gap-2 items-start">
                    <span className={`text-[10px] px-1.5 py-0.5 rounded shrink-0 mt-0.5 ${sev[b.severity]}`}>{b.severity}</span>
                    <span>{b.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {p.links.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {p.links.map((l) => (
                <a key={l.href} href={l.href} data-route="phone" onClick={(e) => { e.preventDefault(); openPhoneWeb(l.href); }} className="text-sky-400 underline">{l.label}</a>
              ))}
            </div>
          )}
        </div>
      </details>
    ))}
  </Wrap>
);

export const ExperienceView = () => (
  <Wrap>
    <H>Experience</H>
    {experience.map((e) => (
      <div key={e.company} className="rounded-xl bg-zinc-800/70 border border-zinc-700/60 p-4">
        <div className="text-lg font-semibold">{e.role}</div>
        <div className="text-sm text-sky-400">{e.company} · {e.dates}</div>
        <ul className="list-disc ml-5 mt-2 space-y-1 text-sm text-zinc-300">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
    ))}
  </Wrap>
);

export const SkillsView = () => (
  <Wrap>
    <H>Skills</H>
    {skillGroups.map((g) => (
      <div key={g.title} className="rounded-xl bg-zinc-800/70 border border-zinc-700/60 p-4">
        <div className="text-lg font-semibold">{g.title}</div>
        <p className="text-sm text-zinc-400 mb-2">{g.text}</p>
        <div className="flex flex-wrap gap-1.5">{g.items.map((i) => <Chip key={i}>{i}</Chip>)}</div>
      </div>
    ))}
  </Wrap>
);

export const ContactView = () => (
  <Wrap>
    <H>Contact</H>
    <p className="text-zinc-400">Open to QA and QA automation roles. Cairo, remote friendly.</p>
    {[
      ["Email", profile.links.emailText, profile.links.email],
      ["LinkedIn", "linkedin.com/in/karim-selim-qa", profile.links.linkedin],
      ["GitHub", "github.com/karimselim", profile.links.github]
    ].map(([l, v, h]) => (
      <a key={l} href={h} data-route="phone" onClick={(e) => { if (!h.startsWith("mailto:")) { e.preventDefault(); openPhoneWeb(h); } }} className="block rounded-xl bg-zinc-800 p-4 active:bg-zinc-700">
        <div className="text-xs text-zinc-400">{l}</div>
        <div className="text-sky-400">{v}</div>
      </a>
    ))}
  </Wrap>
);

export const CVView = () => (
  <Wrap>
    <div>
      <H>{profile.name}</H>
      <div className="text-zinc-400">{profile.title} · {profile.location}</div>
    </div>
    <p className="text-sm text-zinc-300">{profile.summary}</p>
    <div className="text-xs uppercase tracking-widest text-zinc-500">Experience</div>
    {experience.map((e) => (
      <div key={e.company}>
        <div className="font-semibold">{e.role}, {e.company}</div>
        <div className="text-xs text-zinc-400">{e.dates}</div>
        <ul className="list-disc ml-5 mt-1 text-sm text-zinc-300">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
    ))}
    <div className="text-xs uppercase tracking-widest text-zinc-500">Skills</div>
    {skillGroups.map((g) => (
      <div key={g.title} className="text-sm"><b>{g.title}:</b> <span className="text-zinc-300">{g.items.join(", ")}</span></div>
    ))}
  </Wrap>
);
