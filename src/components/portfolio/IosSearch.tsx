import { projects, profile } from "~/data/content";

export interface SearchApp { id: string; title: string; icon: () => JSX.Element; link?: string }

interface Props {
  apps: SearchApp[];
  onOpenApp: (id: string) => void;
  onClose: () => void;
}

interface Hit { kind: "app" | "case" | "action"; id: string; title: string; sub: string }

// Spotlight-style search for the phone: apps, case studies and contact actions.
export default function IosSearch({ apps, onOpenApp, onClose }: Props) {
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => { inputRef.current?.focus(); }, []);

  const query = q.trim().toLowerCase();
  const hits: Hit[] = !query
    ? []
    : [
        ...apps
          .filter((a) => a.title.toLowerCase().includes(query))
          .map((a) => ({ kind: "app" as const, id: a.id, title: a.title, sub: a.link ? a.link.replace(/^https?:\/\//, "") : "App" })),
        ...projects
          .filter((p) => (p.title + " " + p.summary + " " + p.kind).toLowerCase().includes(query))
          .map((p) => ({ kind: "case" as const, id: p.slug, title: p.title, sub: "Case study · Safari" })),
        ...[
          { id: "mail", title: "Email " + profile.name, sub: profile.links.emailText, href: profile.links.email },
          { id: "li", title: "LinkedIn", sub: "linkedin.com/in/karim-selim-qa", href: profile.links.linkedin },
          { id: "gh", title: "GitHub", sub: "github.com/karimselim", href: profile.links.github }
        ]
          .filter((x) => (x.title + " " + x.sub).toLowerCase().includes(query))
          .map((x) => ({ kind: "action" as const, id: x.id, title: x.title, sub: x.sub }))
      ];

  const go = (h: Hit) => {
    if (h.kind === "app") {
      const a = apps.find((x) => x.id === h.id);
      if (a?.link) window.open(a.link, "_blank", "noreferrer");
      else onOpenApp(h.id);
    } else if (h.kind === "case") {
      onOpenApp("safari");
    } else {
      const href = h.id === "mail" ? profile.links.email : h.id === "li" ? profile.links.linkedin : profile.links.github;
      window.open(href, "_blank", "noreferrer");
    }
    onClose();
  };

  return (
    <div className="absolute inset-0 z-[85] flex flex-col bg-black/40 backdrop-blur-xl" style={{ animation: "appIn .18s ease-out" }} onClick={onClose}>
      <div className="pt-14 px-4" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2 rounded-full bg-white/20 border border-white/25 px-4 py-2.5">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/></svg>
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && hits[0]) go(hits[0]); if (e.key === "Escape") onClose(); }}
            placeholder="Search"
            aria-label="Search"
            className="flex-1 bg-transparent outline-none text-white placeholder-white/70 text-[16px]"
          />
          {q && <button onClick={() => setQ("")} aria-label="Clear" className="text-white/80 text-lg leading-none">×</button>}
        </div>
        {query && (
          <div className="mt-3 rounded-2xl bg-white/95 overflow-hidden divide-y divide-zinc-200 max-h-[55vh] overflow-y-auto shadow-xl">
            {hits.length === 0 && <div className="px-4 py-6 text-center text-zinc-500 text-[15px]">No results for "{q}"</div>}
            {hits.map((h) => (
              <button key={h.kind + h.id} className="w-full flex items-center gap-3 px-4 py-3 text-left active:bg-zinc-100" onClick={() => go(h)}>
                {h.kind === "app" ? (
                  <span className="size-9 rounded-[10px] overflow-hidden shrink-0 shadow">{apps.find((a) => a.id === h.id)?.icon()}</span>
                ) : h.kind === "case" ? (
                  <span className="size-9 rounded-[10px] bg-[#007aff]/15 text-[#007aff] flex items-center justify-center shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/><path d="m14.5 9.5-1.8 3.6-3.2 1.4 1.8-3.6z"/></svg>
                  </span>
                ) : (
                  <span className="size-9 rounded-full bg-[#007aff] text-white flex items-center justify-center text-sm font-semibold shrink-0">KS</span>
                )}
                <span className="min-w-0">
                  <span className="block text-[15px] text-black truncate">{h.title}</span>
                  <span className="block text-[12px] text-zinc-500 truncate">{h.sub}</span>
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
