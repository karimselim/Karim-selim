import { useRef, useState } from "react";

const PDF = "cv/Karim_Selim_QA_Resume.pdf";
const PNG = "cv/Karim_Selim_QA_Resume.png";

// Quick Look style PDF viewer: Done, file name, the page on grey, Share and Download at the bottom
export default function CvView() {
  const dark = useStore((st) => st.dark);
  const [zoom, setZoom] = useState(false);
  const last = useRef(0);
  const blue = dark ? "#0a84ff" : "#007aff";
  const sub = dark ? "rgba(235,235,245,.6)" : "rgba(60,60,67,.6)";
  const sep = dark ? "rgba(84,84,88,.6)" : "rgba(60,60,67,.18)";
  const bar = dark ? "rgba(28,28,30,.85)" : "rgba(249,249,249,.85)";
  const goHome = () => window.dispatchEvent(new CustomEvent("phone-home"));
  const share = async () => {
    const url = new URL(PDF, window.location.href).href;
    if ((navigator as any).share) {
      try { await (navigator as any).share({ title: "Karim Selim - CV", url }); } catch { /* cancelled */ }
    } else {
      window.open(url, "_blank", "noopener");
    }
  };
  const tap = () => {
    const now = Date.now();
    if (now - last.current < 300) setZoom((z) => !z);
    last.current = now;
  };
  return (
    <div className="h-full relative flex flex-col" style={{ background: dark ? "#000" : "#e5e5ea", color: dark ? "#fff" : "#000", fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', Helvetica, Arial, sans-serif" }}>
      <div className="shrink-0 pt-4 pb-1 px-4 grid grid-cols-[1fr_auto_1fr] items-center" style={{ background: bar, borderBottom: `0.5px solid ${sep}` }}>
        <button className="justify-self-start text-[17px] font-semibold active:opacity-50" style={{ color: blue }} onClick={goHome}>Done</button>
        <div className="text-center leading-tight py-1">
          <div className="text-[15px] font-semibold">Karim_Selim_QA_Resume.pdf</div>
          <div className="text-[12px]" style={{ color: sub }}>PDF Document · 1 page</div>
        </div>
        <span />
      </div>
      <div className="flex-1 overflow-auto ios-noscroll" style={{ touchAction: "pan-x pan-y pinch-zoom" }} onClick={tap}>
        <div className="p-3 pb-28" style={{ width: zoom ? "240%" : "100%" }}>
          <img src={PNG} alt="Karim Selim CV" draggable={false} className="w-full block rounded-[3px]" style={{ boxShadow: "0 2px 14px rgba(0,0,0,.25)", background: "#fff" }} />
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 pt-2 pb-8 px-10 flex items-center justify-between backdrop-blur-xl" style={{ background: bar, borderTop: `0.5px solid ${sep}`, color: blue }}>
        <button aria-label="Share" onClick={share} className="size-10 flex items-center justify-center active:opacity-50">
          <svg width="20" height="24" viewBox="0 0 20 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 14V2M6 6l4-4 4 4M5 10H3v12h14V10h-2" /></svg>
        </button>
        <a aria-label="Download PDF" href={PDF} download="Karim_Selim_QA_Resume.pdf" className="px-4 h-9 rounded-full flex items-center gap-1.5 text-[15px] font-semibold active:opacity-50" style={{ background: dark ? "rgba(10,132,255,.2)" : "rgba(0,122,255,.12)" }}>
          <svg width="16" height="18" viewBox="0 0 16 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 1v11M3.5 8L8 12.5 12.5 8M1.5 16.5h13" /></svg>
          Download
        </a>
      </div>
    </div>
  );
}
