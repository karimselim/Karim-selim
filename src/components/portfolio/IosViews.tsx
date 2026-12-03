import { useState } from "react";
import { profile, experience, skillGroups } from "~/data/content";
import websites from "~/configs/websites";
const LINKEDIN = (websites.freq.sites.find((x) => x.id === "linkedin") as { link: string }).link;
import { Frame, GlassBar, GlassBtn } from "./IosGlass";

const Row = ({ k, v, icon }: { k: string; v: string; icon: string }) => (
  <div className="flex items-center gap-3 px-4 py-3 text-[16px]">
    <span className="size-[30px] rounded-[8px] shrink-0" style={{ background: icon }} />
    <span>{k}</span>
    <span className="ml-auto text-zinc-500 text-right">{v}</span>
  </div>
);

// Settings: large title, inset rounded groups; Display section wires the
// site's real dark mode and brightness into phone-native controls
export const SettingsView = () => {
  const { dark, brightness, toggleDark, setBrightness } = useStore((st) => ({
    dark: st.dark,
    brightness: st.brightness,
    toggleDark: st.toggleDark,
    setBrightness: st.setBrightness
  }));
  const cardCls = dark ? "ios-card-dark" : "ios-card";
  return (
  <Frame bg={dark ? "#000" : "#f2f2f7"} light={!dark}>
    <div className="px-5 pb-3 ios-large-title">Settings</div>
    <div className="px-4 space-y-5">
      <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={`${cardCls} p-4 flex items-center gap-4 active:opacity-70 transition-opacity`} style={{ color: "inherit", textDecoration: "none", display: "flex", WebkitTapHighlightColor: "transparent" }}>
        <img src="img/ui/avatar.jpg" alt="" className="size-[64px] rounded-full object-cover" />
        <div>
          <div className="text-[21px] font-semibold leading-tight">{profile.name}</div>
          <div className="text-zinc-500 text-[14px]">{profile.title}</div>
          <div className="text-zinc-400 text-[13px]">{profile.location}</div>
        </div>
      </a>
      <div className={`${cardCls} divide-y ${dark ? "divide-zinc-600/50" : "divide-zinc-200/80"}`}>
        <Row k="Bugs reported" v="300+" icon="linear-gradient(#ff6a5e,#ff3b30)" />
        <Row k="Test cases" v="390+" icon="linear-gradient(#5fd0ff,#0a84ff)" />
        <Row k="Tests passing in CI" v="68" icon="linear-gradient(#67f286,#0cbf3b)" />
      </div>
      <div>
        <div className="px-4 pb-1.5 text-[13px] uppercase text-zinc-500">Display</div>
        <div className={`${cardCls} divide-y ${dark ? "divide-zinc-600/50" : "divide-zinc-200/80"}`}>
          <div className="flex items-center gap-3 px-4 py-2.5 text-[16px]">
            <span>Dark Mode</span>
            <button
              aria-label="Toggle dark mode"
              onClick={toggleDark}
              className={`ml-auto w-12 h-7 rounded-full p-0.5 transition-colors duration-200 ${dark ? "bg-green-500" : "bg-zinc-300"}`}
            >
              <span className={`block w-6 h-6 rounded-full bg-white shadow transition-transform duration-200 ${dark ? "translate-x-5" : ""}`} />
            </button>
          </div>
          <div className="flex items-center gap-3 px-4 py-3 text-[16px]">
            <span>Brightness</span>
            <input
              type="range"
              min={30}
              max={100}
              value={brightness}
              onChange={(e) => setBrightness(Number(e.target.value))}
              className="ml-auto w-32 accent-blue-500"
              aria-label="Brightness"
            />
          </div>
        </div>
      </div>
      <div>
        <div className="px-4 pb-1.5 text-[13px] uppercase text-zinc-500">Summary</div>
        <div className={`${cardCls} px-4 py-3.5 text-[15px] leading-relaxed`}>{profile.summary}</div>
      </div>
    </div>
  </Frame>
  );
};

// Calendar: month grid, today in red, experience as events, glass Today button
export const CalendarView = () => {
  const d = new Date();
  const year = d.getFullYear();
  const month = d.getMonth();
  const first = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);
  const dark = useStore((st) => st.dark);
  const [tab, setTab] = useState<"today" | "exp">("today");
  // scroll only the calendar scroller; scrollIntoView also moved the clipped outer ancestors and broke the layout
  const jump = (id: string) => {
    const sc = document.getElementById("cal-scroll");
    const el = document.getElementById(id);
    if (!sc || !el) return;
    const top = el.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - 70;
    sc.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  };
  return (
    <Frame
      bg={dark ? "#000" : "#fff"}
      light={!dark}
      scrollId="cal-scroll"
      bar={
        <div className="flex items-center gap-3 px-5 w-full">
          <GlassBar light={!dark} className="rounded-[30px] flex-1 flex p-1.5">
            <button className={`flex-1 py-2 rounded-[24px] text-[15px] ${tab === "today" ? "g26-sel-light font-semibold text-[#ff3b30]" : "font-medium"}`} onClick={() => { setTab("today"); document.getElementById("cal-scroll")?.scrollTo({ top: 0, behavior: "smooth" }); }}>Today</button>
            <button className={`flex-1 py-2 rounded-[24px] text-[15px] ${tab === "exp" ? "g26-sel-light font-semibold text-[#ff3b30]" : "font-medium"}`} onClick={() => { setTab("exp"); jump("cal-exp"); }}>Experience</button>
          </GlassBar>
        </div>
      }
    >
      <div className="px-5 flex items-end justify-between">
        <div className="ios-large-title text-[#ff3b30]">{d.toLocaleDateString("en-US", { month: "long" })}</div>
        <div className="text-[22px] text-zinc-400 pb-1">{year}</div>
      </div>
      <div className="grid grid-cols-7 text-center text-[11px] text-zinc-400 font-semibold px-3 pt-4">
        {["S", "M", "T", "W", "T", "F", "S"].map((w, i) => <div key={i} className="py-1">{w}</div>)}
      </div>
      <div className="grid grid-cols-7 text-center text-[17px] px-3">
        {cells.map((n, i) => (
          <div key={i} className={`py-1.5 border-t ${dark ? "border-zinc-800" : "border-zinc-100"}`}>
            {n && <span className={`inline-flex size-9 items-center justify-center rounded-full ${n === d.getDate() ? "bg-[#ff3b30] text-white font-semibold" : ""}`}>{n}</span>}
          </div>
        ))}
      </div>
      <div id="cal-exp" className="px-5 pt-6 pb-2 text-[13px] uppercase text-zinc-500 font-medium">Experience</div>
      <div className="px-4 space-y-3">
        {experience.map((e) => (
          <div key={e.company} className={`rounded-2xl ${dark ? "bg-[#ff3b30]/20" : "bg-[#ff3b30]/10"} p-4 flex gap-3`}>
            <div className="w-1 rounded bg-[#ff3b30] shrink-0" />
            <div>
              <div className="font-semibold">{e.role}</div>
              <div className="text-sm text-zinc-500">{e.company} · {e.dates}</div>
              <ul className="list-disc ml-5 mt-1.5 text-[14px] space-y-0.5">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
};

// Notes: white page, yellow accents, floating glass toolbar that jumps between groups
export const NotesView = () => {
  const jump = (i: number) => document.getElementById(`note-${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  return (
    <Frame
      bg="#fff"
      light
      bar={
        <GlassBar light className="rounded-[30px] mx-5 px-2 py-1.5 flex items-center gap-1 w-[calc(100%-40px)] justify-between">
          {skillGroups.map((g, i) => (
            <button key={g.title} className="flex-1 py-2 rounded-[22px] text-[13.5px] font-medium text-[#b88a00] active:g26-sel-light" onClick={() => jump(i)}>{g.title.split(" ")[0]}</button>
          ))}
        </GlassBar>
      }
    >
      <div className="px-6">
        <div className="ios-large-title">Skills</div>
        <div className="text-[13px] text-zinc-400 pt-1">{new Date().toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" })}</div>
      </div>
      <div className="px-6 pt-4 space-y-6">
        {skillGroups.map((g, i) => (
          <div key={g.title} id={`note-${i}`} className="space-y-2 scroll-mt-24">
            <div className="text-[20px] font-bold">
              <mark className="bg-transparent" style={{ backgroundImage: "linear-gradient(transparent 58%, #ffe066 58%)" }}>{g.title}</mark>
            </div>
            <div className="text-[14px] text-zinc-500">{g.text}</div>
            <ul className="space-y-2">
              {g.items.map((it) => (
                <li key={it} className="flex items-center gap-3 text-[16px]">
                  <span className="size-[20px] rounded-full border-[1.6px] border-[#e5b800] shrink-0" />
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Frame>
  );
};

export { GlassBtn };
