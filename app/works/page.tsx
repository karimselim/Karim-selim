import Link from "next/link";
import type { Metadata } from "next";
import { projects } from "@/shared/data/content";

export const metadata: Metadata = {
  title: "Work",
  description: "QA case studies and frontend projects by Karim Selim.",
};

export default function WorksPage() {
  return (
    <div className="relative z-10 w-full selection:bg-red-900 pt-36 md:pt-48 pb-24 px-6 md:px-16 lg:px-24 max-w-7xl mx-auto">
      <h1 className="font-cinzel text-5xl md:text-8xl uppercase text-neutral-900 leading-none">
        Work
      </h1>
      <p className="mt-6 max-w-xl font-sans text-xs md:text-sm tracking-widest leading-relaxed text-neutral-600">
        QA first: 300+ bugs reported and 393 test cases across two client products, plus a
        68-test Playwright suite. Then the frontend project I built.
      </p>
      <ul className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
        {projects.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/works/${p.slug}`}
              className="group flex h-full flex-col justify-between border border-neutral-300 bg-white p-8 md:p-10 transition-[border-color,box-shadow] duration-500 hover:border-[#b91c1c] hover:shadow-[0_0_30px_rgba(185,28,28,0.25)]"
            >
              <div>
                <div className="flex justify-between items-start">
                  <span className="font-cinzel text-5xl text-transparent [-webkit-text-stroke:1px_rgba(10,10,10,0.25)]">
                    {p.index}
                  </span>
                  <span className="text-[10px] tracking-[0.25em] uppercase text-[#b91c1c] font-sans">
                    {p.kind}
                  </span>
                </div>
                <h2 className="mt-8 font-cinzel text-3xl uppercase text-neutral-900">{p.title}</h2>
                <p className="mt-3 font-sans text-xs leading-relaxed tracking-wider text-neutral-600">
                  {p.summary}
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                {p.chips.map((c) => (
                  <span key={c} className="border border-neutral-300 px-3 py-1 text-[10px] tracking-[0.2em] uppercase font-sans text-neutral-600">
                    {c}
                  </span>
                ))}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
