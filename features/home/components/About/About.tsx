"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

// Swap this file when the final portrait is ready.
const PORTRAIT = "/assets/images/portrait.svg";

const FACTS = [
  { value: "300+", label: "bugs reported" },
  { value: "393", label: "test cases" },
  { value: "68", label: "tests in CI" },
];

export default function About() {
  const containerRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current || !leftColRef.current || !rightColRef.current)
        return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 60%",
          toggleActions: "play none none none",
        },
      });

      tl.fromTo(
        leftColRef.current,
        { y: 100, opacity: 0 },
        { y: 0, opacity: 0.9, duration: 1.2, ease: "power3.out" },
      ).fromTo(
        rightColRef.current.children,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.15, ease: "power2.out" },
        "-=0.9",
      );
    },
    { scope: containerRef },
  );

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center z-10 text-neutral-900 selection:bg-red-900 overflow-hidden"
    >
      <div className="absolute inset-0 bg-linear-to-b from-transparent to-[#f4f1ea] pointer-events-none z-0"></div>

      <div className="relative z-20 grid grid-cols-1 md:grid-cols-2 w-full px-8 md:px-16 lg:px-24 gap-12 max-w-7xl mx-auto">
        <div
          ref={leftColRef}
          className="relative w-full aspect-3/4 md:aspect-auto md:h-[80vh] flex items-center justify-center opacity-0"
        >
          <div className="relative w-full h-[80%] max-w-sm ml-auto mr-12 overflow-hidden border border-neutral-300/50 shadow-2xl">
            <Image
              src={PORTRAIT}
              alt="Portrait of Karim Selim"
              fill
              priority
              unoptimized={PORTRAIT.endsWith(".svg")}
              className="object-cover object-center grayscale hover:grayscale-0 transition-[filter] duration-1000 ease-in-out"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
        <div
          ref={rightColRef}
          className="flex flex-col justify-center space-y-8 py-24 md:pr-12"
        >
          <h2 className="text-sm font-sans tracking-[0.3em] text-neutral-500 uppercase">
            About
          </h2>

          <div className="space-y-6 text-neutral-800 font-serif leading-relaxed text-lg md:text-xl">
            <p>
              <span className="text-5xl font-cinzel text-[#b91c1c] float-left mr-3 mt-1 leading-none drop-shadow-[0_0_15px_rgba(185,28,28,0.5)]">
                U
              </span>
              sers don&apos;t read bug reports. They just leave. So I build the
              pixels, then break them. Politely.
            </p>
            <p>
              I&apos;m Karim, a QA engineer in Cairo. I test by hand and with
              Playwright and TypeScript, cover APIs and GraphQL, and I write
              bug reports a developer can reproduce on the first try.
            </p>
            <p>
              I also built frontends for over a year, so I know where
              interfaces tend to crack. At 99Bridges I was the only tester on
              two client products.
            </p>
          </div>

          <div className="pt-2">
            <div className="w-12 h-px bg-neutral-700 mb-5" />
            <dl className="flex gap-8 md:gap-12">
              {FACTS.map((f) => (
                <div key={f.label}>
                  <dt className="text-3xl md:text-4xl font-cinzel text-neutral-900">
                    {f.value}
                  </dt>
                  <dd className="mt-1 text-[10px] tracking-[0.3em] text-neutral-500 uppercase font-sans">
                    {f.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
