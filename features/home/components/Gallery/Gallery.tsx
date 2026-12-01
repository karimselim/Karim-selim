"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Project, projects } from "@/shared/data/content";

gsap.registerPlugin(ScrollTrigger);

function ProjectCard({ project, className }: { project: Project; className: string }) {
  return (
    <Link
      href={`/works/${project.slug}`}
      className={`project-card group relative shrink-0 flex flex-col justify-between border border-neutral-800 bg-[#0a0a0a] p-8 md:p-10 transition-[border-color,box-shadow,transform] duration-500 hover:border-[#38bdf8] hover:shadow-[0_0_30px_rgba(56,189,248,0.25)] ${className}`}
    >
      <div>
        <div className="flex items-start justify-between">
          <span className="font-cinzel text-6xl md:text-8xl text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.25)] group-hover:[-webkit-text-stroke:1px_rgba(56,189,248,0.9)] transition-all duration-500">
            {project.index}
          </span>
          <span className="text-[10px] font-sans tracking-[0.25em] text-[#38bdf8] uppercase text-right">
            {project.kind}
          </span>
        </div>
        <h4 className="mt-8 md:mt-12 font-cinzel text-3xl md:text-5xl text-neutral-100 uppercase leading-tight">
          {project.title}
        </h4>
        <p className="mt-4 max-w-md font-sans text-xs md:text-sm leading-relaxed tracking-wider text-neutral-400">
          {project.summary}
        </p>
      </div>
      <div className="mt-8">
        <div className="flex gap-8 mb-6">
          {project.stats.slice(0, 3).map((s) => (
            <div key={s.label}>
              <div className="font-cinzel text-2xl md:text-4xl text-neutral-100">{s.value}</div>
              <div className="mt-1 max-w-[9rem] text-[9px] tracking-[0.2em] text-neutral-500 uppercase font-sans">
                {s.label}
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {project.chips.map((c) => (
            <span key={c} className="border border-neutral-800 px-3 py-1 text-[9px] md:text-[10px] tracking-[0.2em] uppercase font-sans text-neutral-400">
              {c}
            </span>
          ))}
        </div>
        <span className="mt-6 inline-block text-[10px] tracking-[0.3em] uppercase font-sans text-neutral-500 group-hover:text-white transition-colors">
          Read the case study
        </span>
      </div>
    </Link>
  );
}

interface GalleryRowProps {
  title: string;
  subtitle: string;
  items: Project[];
  isReverse?: boolean;
}

function GalleryRow({ title, subtitle, items, isReverse = false }: GalleryRowProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [hasMounted, setHasMounted] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    setHasMounted(true);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useGSAP(
    () => {
      if (!sectionRef.current || !trackRef.current || isMobile || !hasMounted)
        return;

      // scrollWidth is read once per refresh, not on every scroll tick
      let travel = 0;
      const measure = () => {
        travel = Math.max(0, trackRef.current!.scrollWidth - window.innerWidth);
        return travel;
      };

      gsap.fromTo(
        trackRef.current,
        { x: () => (isReverse ? -measure() : 0) },
        {
          x: () => (isReverse ? 0 : -measure()),
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => `+=${Math.round(travel * 0.9) + window.innerHeight * 0.5}`,
            pin: true,
            anticipatePin: 1,
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [isMobile, hasMounted, isReverse] },
  );

  if (!hasMounted) return null;

  if (isMobile) {
    return (
      <section className="relative w-full py-20 px-6">
        <h2 className="text-sm font-sans tracking-[0.3em] text-[#38bdf8] uppercase mb-4">
          {subtitle}
        </h2>
        <h3 className="text-5xl font-cinzel text-neutral-200 uppercase mb-12">{title}</h3>
        <div className="flex flex-col gap-8">
          {items.map((p) => (
            <ProjectCard key={p.slug} project={p} className="min-h-[28rem]" />
          ))}
        </div>
      </section>
    );
  }

  const trackPadding = isReverse ? "pl-[20vw] pr-[10vw]" : "pl-[10vw] pr-[20vw]";

  return (
    <section ref={sectionRef} className="relative w-full h-screen overflow-hidden">
      {/* One static radial gradient replaces the old blurred blend-mode layers */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(60vw 60vw at 50% 50%, rgba(56,189,248,0.16), rgba(5,5,5,0) 70%)",
        }}
      />
      <div
        ref={trackRef}
        className={`flex h-full w-max items-center ${trackPadding} gap-24`}
      >
        <div className="relative z-30 flex flex-col justify-center h-full shrink-0 w-[34vw]">
          <h2 className="text-sm font-sans tracking-[0.3em] text-[#38bdf8] uppercase mb-4">
            {subtitle}
          </h2>
          <h3 className="text-8xl font-cinzel text-neutral-200 uppercase">
            {title.split(" ").map((word, i) => (
              <span key={i} className="block">
                {word}
              </span>
            ))}
          </h3>
        </div>
        <div className="flex h-[78vh] items-center gap-16">
          {items.map((p) => (
            <ProjectCard key={p.slug} project={p} className="h-full w-[38vw] max-w-[640px]" />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Gallery() {
  return (
    <div id="work" className="relative z-0 w-full selection:bg-sky-900 leading-normal">
      <GalleryRow title="Selected Work" subtitle="Case studies" items={projects} />
    </div>
  );
}
