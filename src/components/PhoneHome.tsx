import React, { useEffect, useRef, useState } from "react";
import { HOLD_MS, pillStyle, searchLayer, dotsLayer, searchText, dotButton } from "./phoneHomeStyle";
import { apps, music } from "~/configs";
import HomeMusic from "./portfolio/HomeMusic";
import type { AppsData } from "~/types";

// Phone home screen: app icons spread over the wallpaper in a grid, like iOS.
// Two pages, swipe sideways to flip between them, page dots at the bottom.
// Replaces the macOS dock on phones.
const SLOT = { width: 60, height: 60, borderRadius: 14, overflow: "hidden" } as const;

const Icon = ({ a }: { a: AppsData }) =>
  a.iconComp ? (
    <span style={{ ...SLOT, display: "block" }}><a.iconComp /></span>
  ) : (
    <img src={a.imgPhone ?? a.img} width={60} height={60} alt="" draggable={false} style={SLOT} />
  );

const Page = ({ list, open, moved, children }: { list: AppsData[]; open: (id: string) => void; moved: React.MutableRefObject<boolean>; children?: React.ReactNode }) => (
  <div style={{ width: "50%", position: "relative" }}>
    <div className="grid grid-cols-4 gap-y-6 px-4" style={{ alignContent: "start", paddingTop: "calc(env(safe-area-inset-top) + 48px)" }}>
      {list.map((a) => (
        <button
          key={a.id}
          aria-label={a.title}
          className="flex flex-col items-center gap-1.5 bg-transparent border-0 p-0"
          style={{ WebkitTapHighlightColor: "transparent" }}
          onClick={(e) => {
            e.stopPropagation();
            if (moved.current) return;
            if (a.link) window.open(a.link, "_blank", "noopener");
            else open(a.id);
          }}
        >
          <Icon a={a} />
          <span className="text-[11px] text-white" style={{ textShadow: "0 1px 3px rgba(0,0,0,.6)" }}>{a.title}</span>
        </button>
      ))}
    </div>
    {children}
  </div>
);

const PhoneHome = ({ open, active }: { open: (id: string) => void; active: boolean }) => {
  const all = apps.filter((a) => a.id !== "launchpad" && a.id !== "vscode" && a.id !== "terminal" && !a.laptopOnly);
  const p1 = all.filter((a) => (a.page ?? 1) === 1);
  const p2 = all.filter((a) => a.page === 2);
  const [page, setPage] = useState(0);
  const [dx, setDx] = useState<number | null>(null);
  const [dots, setDots] = useState(false); // false: the Search pill, true: the page dots
  const holdT = useRef<ReturnType<typeof setTimeout>>();
  const wake = () => { clearTimeout(holdT.current); setDots(true); };
  const rest = () => { clearTimeout(holdT.current); holdT.current = setTimeout(() => setDots(false), HOLD_MS); };
  useEffect(() => () => clearTimeout(holdT.current), []);
  // lets tests and other parts of the phone UI switch page like a swipe would
  useEffect(() => {
    const on = (e: Event) => { wake(); setPage((e as CustomEvent<number>).detail === 1 ? 1 : 0); rest(); };
    window.addEventListener("phone-page", on);
    return () => window.removeEventListener("phone-page", on);
  }, []);
  const st = useRef<{ x: number; y: number; dir: "" | "h" | "v"; t: number } | null>(null);
  const moved = useRef(false);
  const W = typeof window !== "undefined" ? window.innerWidth : 390;

  const down = (e: React.TouchEvent) => {
    const t = e.touches[0];
    moved.current = false;
    // keep the left-edge back swipe and the bottom exit swipe for the global gestures
    st.current = t.clientX < 28 || t.clientY > window.innerHeight - 36 ? null : { x: t.clientX, y: t.clientY, dir: "", t: performance.now() };
  };
  const move = (e: React.TouchEvent) => {
    const s = st.current;
    if (!s) return;
    const t = e.touches[0];
    const mx = t.clientX - s.x, my = t.clientY - s.y;
    if (s.dir === "") {
      if (Math.abs(mx) < 8 && Math.abs(my) < 8) return;
      s.dir = Math.abs(mx) > Math.abs(my) ? "h" : "v";
    }
    if (s.dir !== "h") return;
    moved.current = true;
    wake();
    // rubber-band at the first and last page
    const over = (page === 0 && mx > 0) || (page === 1 && mx < 0);
    setDx(over ? mx * 0.25 : mx);
  };
  const up = () => {
    const s = st.current;
    st.current = null;
    if (dx !== null && s?.dir === "h") {
      // a light swipe is enough: a tenth of the screen, or a short quick flick
      const v = Math.abs(dx) / Math.max(1, performance.now() - s.t);
      const far = Math.abs(dx) > W * 0.09;
      const flick = Math.abs(dx) > 14 && v > 0.45;
      if ((far || flick) && dx < 0 && page === 0) setPage(1);
      else if ((far || flick) && dx > 0 && page === 1) setPage(0);
    }
    setDx(null);
    if (s?.dir === "h") rest();
    setTimeout(() => { moved.current = false; }, 50);
  };

  const base = -page * W + (dx ?? 0);
  return (
    <div
      className="absolute inset-x-0 top-0 bottom-0 overflow-hidden"
      data-phone-grid
      onTouchStart={down}
      onTouchMove={move}
      onTouchEnd={up}
      onTouchCancel={up}
      style={{
        zIndex: active ? 20 : 0,
        pointerEvents: active ? "auto" : "none",
        transform: active ? "scale(1)" : "scale(1.14)",
        filter: active ? "blur(0px)" : "blur(6px)",
        opacity: active ? 1 : 0.4,
        transformOrigin: "50% 40%",
        touchAction: "pan-y",
        transition: active
          ? "transform .5s cubic-bezier(.32,.72,0,1), filter .4s ease, opacity .4s ease"
          : "transform .5s cubic-bezier(.32,.72,0,1), filter .4s ease, opacity .35s ease"
      }}
    >
      <div style={{ display: "flex", width: "200%", height: "100%", transform: `translate3d(${base}px,0,0)`, transition: dx === null ? "transform .3s cubic-bezier(.32,.72,0,1)" : "none" }}>
        <Page list={p1} open={open} moved={moved}>
          <HomeMusic title={music.title} artist={music.artist} cover={music.cover} audio={music.audio} />
        </Page>
        <Page list={p2} open={open} moved={moved} />
      </div>
      <div style={pillStyle}>
        <div style={searchLayer(!dots)} aria-hidden="true">
          <span style={searchText}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><circle cx="10" cy="10" r="6.5" /><path d="m15 15 6 6" /></svg>
            Search
          </span>
        </div>
        <div style={dotsLayer(dots)}>
          {[0, 1].map((i) => (
            <button key={i} aria-label={`Page ${i + 1}`} onClick={() => { wake(); setPage(i); rest(); }} style={dotButton(i === page)} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PhoneHome;
