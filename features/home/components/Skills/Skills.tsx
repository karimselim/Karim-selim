"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import { experience, skillGroups } from "@/shared/data/content";

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      gsap.fromTo(
        ".reveal-card",
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative min-h-screen w-full py-20 md:py-32 px-6 md:px-16 flex flex-col items-center justify-center"
    >
      <div className="text-center mb-12 md:mb-20 max-w-2xl relative z-10">
        <h2 className="text-sm font-sans tracking-[0.4em] text-[#8a0303] uppercase mb-4 md:mb-6">
          Toolbox
        </h2>
        <h3 className="text-4xl md:text-7xl font-cinzel text-neutral-200 uppercase tracking-widest mb-6">
          Skills
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-10 w-full max-w-7xl">
        {skillGroups.map((g) => (
          <div
            key={g.title}
            className="reveal-card flex flex-col bg-[#080808] border border-neutral-900 p-8 md:p-10 transition-[border-color,transform] duration-500 hover:-translate-y-2 hover:border-[#8a0303]/50"
          >
            <h4 className="font-cinzel text-2xl text-neutral-200 uppercase mb-4">{g.title}</h4>
            <p className="font-sans text-xs leading-relaxed tracking-widest text-neutral-500 mb-8 min-h-12">
              {g.text}
            </p>
            <ul className="flex flex-col gap-3 font-sans text-xs tracking-widest text-neutral-400 uppercase grow">
              {g.items.map((it) => (
                <li key={it} className="flex items-start gap-3">
                  <span className="text-[#8a0303]">⨯</span>
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="w-full max-w-7xl mt-24 md:mt-32">
        <h3 className="text-sm font-sans tracking-[0.4em] text-[#8a0303] uppercase mb-8 text-center">
          Experience
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
          {experience.map((e) => (
            <div key={e.company} className="reveal-card relative bg-[#080808] border border-neutral-800 p-8 md:p-10">
              <div className="flex items-baseline justify-between gap-4 mb-2">
                <h4 className="font-cinzel text-2xl md:text-3xl text-neutral-100 uppercase">{e.company}</h4>
                <span className="font-cinzel text-neutral-600 text-xl">{e.index}</span>
              </div>
              <p className="font-sans text-xs tracking-[0.2em] text-[#8a0303] uppercase">{e.role}</p>
              <p className="font-sans text-[10px] tracking-[0.2em] text-neutral-500 uppercase mt-1 mb-6">{e.dates}</p>
              <ul className="space-y-3 font-sans text-xs md:text-sm leading-relaxed text-neutral-400">
                {e.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span className="text-[#8a0303] mt-px">⨯</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-[#050505] border border-neutral-800 font-sans tracking-[0.3em] text-xs uppercase text-neutral-300 hover:text-white hover:border-[#8a0303] hover:bg-[#8a0303]/10 transition-all duration-300"
          >
            Get in touch
          </Link>
        </div>
      </div>
    </section>
  );
}
