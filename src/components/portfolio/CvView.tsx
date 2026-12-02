import { useRef, useState } from "react";
const LBL = { dl: "Download PDF" };

const PDF = "cv/Karim_Selim_QA_Resume.pdf";
const PNG = "cv/Karim_Selim_QA_Resume.png";

// CV page filling the phone screen (fit to width, scrolls), own back and download buttons
export default function CvView() {
  const dark = useStore((st) => st.dark);
  const goHome = () => window.dispatchEvent(new CustomEvent("phone-home"));
  const [zoom, setZoom] = useState(false);
  const last = useRef(0);
  const tap = () => { const n = Date.now(); if (n - last.current < 320) setZoom((z) => !z); last.current = n; };
  const save = async () => {
    const url = new URL(PDF, window.location.href).href;
    try {
      const blob = await (await fetch(url)).blob();
      const file = new File([blob], "Karim_Selim_QA_Resume.pdf", { type: "application/pdf" });
      const nav = navigator as any;
      if (nav.canShare && nav.canShare({ files: [file] })) { await nav.share({ files: [file], title: "Karim Selim - CV" }); return; }
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "Karim_Selim_QA_Resume.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch { /* cancelled */ }
  };
  const gl = `g26 g26-s ${dark ? "g26-dark" : "g26-light"}`;
  return (
    <div className="h-full relative" style={{ background: "#fff", color: "#000" }}>
      <div className="absolute inset-0 overflow-auto ios-noscroll" onClick={tap} style={{ touchAction: "pan-x pan-y pinch-zoom", WebkitOverflowScrolling: "touch", background: "#fff" }}>
        <div style={{ height: 84, background: "#fff" }} />
        <img src={PNG} alt="Karim Selim CV" draggable={false} style={{ display: "block", width: zoom ? "170%" : "100%", maxWidth: "none", height: "auto", background: "#fff" }} />
        <div style={{ height: 110 }} />
      </div>
      <button aria-label="Back" onClick={goHome} className={`${gl} absolute flex items-center justify-center rounded-full`} style={{ left: 16, top: 30, width: 46, height: 46, color: "#000", zIndex: 5 }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
      </button>
      <div className="absolute flex" style={{ left: 0, right: 0, bottom: 28, justifyContent: "center", gap: 10, zIndex: 5 }}>
        <button aria-label="Download PDF" onClick={save} className={`${gl} flex items-center justify-center rounded-full`} style={{ height: 52, padding: "0 26px", gap: 8, color: dark ? "#fff" : "#000", fontSize: 16, fontWeight: 600 }}>
          <svg width="16" height="18" viewBox="0 0 16 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 1v11M3.5 8L8 12.5 12.5 8M1.5 16.5h13" /></svg>
          {LBL.dl}
        </button>
      </div>
    </div>
  );
}
