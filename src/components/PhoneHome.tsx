import React from "react";
import { apps } from "~/configs";

// Phone home screen: app icons spread over the wallpaper in a grid, like iOS.
// Replaces the macOS dock on phones.
const PhoneHome = ({ open, active }: { open: (id: string) => void; active: boolean }) => {
  const list = apps.filter((a) => a.id !== "launchpad" && a.id !== "vscode" && a.id !== "terminal" && !a.laptopOnly);
  return (
    <div
      className="absolute inset-x-0 top-0 grid grid-cols-4 gap-y-6 px-4"
      data-phone-grid
      style={{
        zIndex: active ? 20 : 0,
        pointerEvents: active ? "auto" : "none",
        transform: active ? "scale(1)" : "scale(1.14)",
        filter: active ? "blur(0px)" : "blur(6px)",
        opacity: active ? 1 : 0.4,
        transformOrigin: "50% 40%",
        transition: active
          ? "transform .5s cubic-bezier(.32,.72,0,1), filter .4s ease, opacity .4s ease"
          : "transform .5s cubic-bezier(.32,.72,0,1), filter .4s ease, opacity .35s ease",
        paddingTop: "calc(env(safe-area-inset-top) + 48px)", alignContent: "start" }}
    >
      {list.map((a) => (
        <button
          key={a.id}
          aria-label={a.title}
          className="flex flex-col items-center gap-1.5 bg-transparent border-0 p-0"
          style={{ WebkitTapHighlightColor: "transparent" }}
          onClick={(e) => {
            e.stopPropagation();
            if (a.link) window.open(a.link, "_blank", "noopener");
            else open(a.id);
          }}
        >
          <img src={a.imgPhone ?? a.img} width={60} height={60} alt="" draggable={false} style={{ width: 60, height: 60, borderRadius: 14 }} />
          <span className="text-[11px] text-white" style={{ textShadow: "0 1px 3px rgba(0,0,0,.6)" }}>{a.title}</span>
        </button>
      ))}
    </div>
  );
};

export default PhoneHome;
