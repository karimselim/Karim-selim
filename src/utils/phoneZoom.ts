// iOS-style app zoom. The window stays full-size; a uniform scale about a computed
// origin plus a clip-path crop turns it into the icon's rounded square, so the app
// appears to grow out of (or fall back into) the tapped icon.
const EASE = "cubic-bezier(.32,.72,0,1)"; // iOS spring-like curve

const iconRectFor = (title: string): DOMRect | null => {
  const btn = document.querySelector(`button[aria-label="${title}"]`);
  if (!btn) return null;
  // measure the icon at rest: the home grid is scaled while an app is open
  const grid = btn.closest("[data-phone-grid]") as HTMLElement | null;
  const saved = grid ? [grid.style.transform, grid.style.transition] : null;
  if (grid) { grid.style.transition = "none"; grid.style.transform = "none"; }
  const r = (btn.querySelector("img") ?? btn).getBoundingClientRect();
  if (grid && saved) { void grid.offsetWidth; grid.style.transform = saved[0]; grid.style.transition = saved[1]; }
  return r;
};

export const phoneZoom = (id: string, title: string, dir: "open" | "close", done?: () => void): void => {
  const el = document.getElementById(`window-${id}`) as HTMLElement | null;
  const icon = iconRectFor(title);
  if (!el || !icon) { done?.(); return; }
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) { done?.(); return; }
  el.getAnimations().forEach((a) => a.cancel());
  el.style.transformOrigin = "";
  const wr = el.getBoundingClientRect();
  const W = wr.width, H = wr.height;
  const s = icon.width / W;
  // screen position of the window's centre must land on the icon centre
  const Cx = icon.left + icon.width / 2 - wr.left, Cy = icon.top + icon.height / 2 - wr.top;
  const Mx = W / 2, My = H / 2;
  const ox = (Cx - s * Mx) / (1 - s), oy = (Cy - s * My) / (1 - s);
  const band = (H - W) / 2;
  const small = `inset(${band}px 0px ${band}px 0px round ${16 / s}px)`;
  const full = "inset(0px 0px 0px 0px round 0px)";
  el.style.transformOrigin = `${ox}px ${oy}px`;
  el.style.visibility = "visible";
  el.style.opacity = "1";
  el.style.willChange = "transform, clip-path";
  // Rnd positions the window with an inline translate; scale after it so the translate is not scaled
  const base = el.style.transform || "none";
  const sc = (v: number) => (base === "none" ? `scale(${v})` : `${base} scale(${v})`);
  const frames: Keyframe[] =
    dir === "open"
      ? [{ transform: sc(s), clipPath: small, opacity: 0 }, { transform: sc(s + (1 - s) * 0.08), clipPath: small, opacity: 1, offset: 0.1 }, { transform: sc(1), clipPath: full, opacity: 1 }]
      : [{ transform: sc(1), clipPath: full, opacity: 1 }, { transform: sc(s), clipPath: small, opacity: 1, offset: 0.8 }, { transform: sc(s), clipPath: small, opacity: 0 }];
  const anim = el.animate(frames, { duration: dir === "open" ? 520 : 440, easing: EASE, fill: "both" });
  anim.onfinish = () => {
    el.style.transformOrigin = "";
    el.style.visibility = "";
    el.style.opacity = "";
    el.style.willChange = "";
    anim.cancel();
    done?.();
  };
};
