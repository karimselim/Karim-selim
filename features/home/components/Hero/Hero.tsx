"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const textTitleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Entrance Animation - only animate textTitleRef (textBgRef no longer exists in JSX)
    const tl = gsap.timeline();
    tl.fromTo(
      textTitleRef.current,
      { opacity: 0, scale: 0.9, filter: "blur(10px)" },
      {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        duration: 2,
        ease: "power3.out",
      },
    );

    // Mouse Parallax Effect — use quickTo to avoid creating fresh tweens per event
    const qX = gsap.quickTo(textTitleRef.current, "x", {
      ease: "power2.out",
      duration: 1,
    });
    const qY = gsap.quickTo(textTitleRef.current, "y", {
      ease: "power2.out",
      duration: 1,
    });
    const qRotY = gsap.quickTo(textTitleRef.current, "rotationY", {
      ease: "power2.out",
      duration: 1,
    });
    const qRotX = gsap.quickTo(textTitleRef.current, "rotationX", {
      ease: "power2.out",
      duration: 1,
    });

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const xPos = (e.clientX / innerWidth - 0.5) * 2;
      const yPos = (e.clientY / innerHeight - 0.5) * 2;

      qX(xPos * -30);
      qY(yPos * -20);
      qRotY(xPos * 5);
      qRotX(yPos * -5);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden text-neutral-900 z-10 selection:bg-red-900"
      style={{ perspective: "1000px" }}
    >
      <div
        ref={textTitleRef}
        className="relative z-20 flex flex-col w-full max-w-7xl mx-auto px-8 md:px-16 mt-[-20vh] md:mt-[-30vh] pointer-events-none"
        style={{ mixBlendMode: "normal" }}
      >
        <h1 className="sr-only">Karim Selim, QA Engineer</h1>
        <span
          aria-hidden
          className="text-7xl md:text-[12vw] font-cinzel text-neutral-900 uppercase tracking-tighter drop-shadow-2xl leading-[0.8] self-start md:ml-[10%]"
        >
          BUILD
        </span>
        <span
          aria-hidden
          className="text-6xl md:text-[8vw] font-serif italic text-neutral-900/90 lowercase tracking-widest drop-shadow-xl self-center mt-[-6vh] z-10"
        >
          &amp;
        </span>
        <span
          aria-hidden
          className="text-8xl md:text-[12vw] font-cinzel font-black italic uppercase tracking-tighter text-transparent leading-[0.8] self-end mt-[-2vh]"
          style={{
            WebkitTextStroke: "2px rgba(10,10,10,0.9)",
            filter: "drop-shadow(0 0 20px rgba(185,28,28,0.3))",
          }}
        >
          BREAK
        </span>
      </div>

      <div className="absolute inset-x-8 bottom-8 md:bottom-12 flex flex-row justify-between items-end pointer-events-none z-30 opacity-80">
        <div className="flex flex-col space-y-2">
          <span className="text-xs tracking-[0.5em] font-sans uppercase text-neutral-800">
            Karim Selim
          </span>
          <span className="text-xs tracking-[0.3em] font-sans uppercase text-neutral-500">
            QA Engineer
          </span>
          <span className="text-sm font-serif italic text-red-800">
            Cairo, Egypt
          </span>
        </div>

        <p className="text-right text-neutral-500 font-serif tracking-[0.2em] text-[10px] md:text-sm uppercase max-w-[200px] md:max-w-xs leading-relaxed">
          &quot;Users don&apos;t read bug reports.
          <br />
          They just leave.&quot;
        </p>
      </div>
    </section>
  );
}
