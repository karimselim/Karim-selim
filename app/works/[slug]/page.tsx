import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects } from "@/shared/data/content";

type Params = { slug: string };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary } : {};
}

const sev: Record<string, string> = {
  Critical: "text-red-500 border-red-700",
  High: "text-orange-400 border-orange-800",
  Medium: "text-yellow-500 border-yellow-900",
  Low: "text-neutral-400 border-neutral-700",
};

export default async function CaseStudy({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];

  return (
    <article className="relative z-10 w-full selection:bg-green-900 pt-36 md:pt-48 pb-24 px-6 md:px-16 lg:px-24 max-w-5xl mx-auto">
      <Link href="/works" className="font-sans text-[10px] tracking-[0.3em] uppercase text-neutral-500 hover:text-white">
        Back to work
      </Link>
      <p className="mt-10 font-sans text-[10px] tracking-[0.3em] uppercase text-[#22c55e]">{p.kind}</p>
      <h1 className="mt-3 font-cinzel text-4xl md:text-7xl uppercase text-neutral-100 leading-tight">{p.title}</h1>
      <p className="mt-6 max-w-2xl font-serif text-lg md:text-xl text-neutral-300 leading-relaxed">{p.summary}</p>

      <dl className="mt-12 flex flex-wrap gap-10 border-y border-neutral-900 py-8">
        {p.stats.map((s) => (
          <div key={s.label}>
            <dt className="font-cinzel text-4xl text-neutral-100">{s.value}</dt>
            <dd className="mt-1 max-w-[12rem] text-[10px] tracking-[0.2em] uppercase text-neutral-500 font-sans">{s.label}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-14">
        <h2 className="font-sans text-xs tracking-[0.3em] uppercase text-[#22c55e] mb-4">The problem</h2>
        <p className="font-serif text-lg leading-relaxed text-neutral-300">{p.problem}</p>
      </section>

      <section className="mt-14">
        <h2 className="font-sans text-xs tracking-[0.3em] uppercase text-[#22c55e] mb-4">What I tested</h2>
        <ul className="space-y-3 font-serif text-lg text-neutral-300">
          {p.tested.map((t) => (
            <li key={t} className="flex gap-3"><span className="text-[#22c55e]">⨯</span><span>{t}</span></li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="font-sans text-xs tracking-[0.3em] uppercase text-[#22c55e] mb-4">Tools</h2>
        <div className="flex flex-wrap gap-2">
          {p.tools.map((t) => (
            <span key={t} className="border border-neutral-800 px-3 py-1 text-[10px] tracking-[0.2em] uppercase font-sans text-neutral-400">{t}</span>
          ))}
        </div>
      </section>

      {p.note && <p className="mt-14 font-serif text-lg leading-relaxed text-neutral-400">{p.note}</p>}

      {p.bugs && (
        <section className="mt-14">
          <h2 className="font-sans text-xs tracking-[0.3em] uppercase text-[#22c55e] mb-6">{p.bugsTitle}</h2>
          <ul className="divide-y divide-neutral-900 border-y border-neutral-900">
            {p.bugs.map((b) => (
              <li key={b.title} className="py-5 flex flex-col md:flex-row md:items-baseline gap-3 md:gap-6">
                <span className={`shrink-0 w-fit border px-2 py-0.5 text-[10px] tracking-[0.2em] uppercase font-sans ${sev[b.severity]}`}>{b.severity}</span>
                <div>
                  <p className="font-serif text-lg text-neutral-200">{b.title}</p>
                  {b.detail && <p className="mt-1 font-sans text-xs tracking-wider leading-relaxed text-neutral-500">{b.detail}</p>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {p.links.length > 0 && (
        <section className="mt-14 flex flex-wrap gap-4">
          {p.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="px-6 py-3 border border-neutral-800 font-sans text-[10px] tracking-[0.3em] uppercase text-neutral-300 hover:text-white hover:border-[#22c55e] transition-colors">
              {l.label}
            </a>
          ))}
        </section>
      )}

      <div className="mt-20 border-t border-neutral-900 pt-8">
        <Link href={`/works/${next.slug}`} className="font-cinzel text-2xl md:text-4xl uppercase text-neutral-400 hover:text-white transition-colors">
          Next: {next.title}
        </Link>
      </div>
    </article>
  );
}
