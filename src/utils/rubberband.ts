// iOS-style elastic overscroll for phone apps. Works even when the content is shorter than the screen.
const H = 700;
const damp = (d: number) => (1 - 1 / ((d * 0.55) / H + 1)) * H;

const findScroller = (t: EventTarget | null): HTMLElement | null => {
  let el = t as HTMLElement | null;
  while (el && el.nodeType === 1) {
    if (el.id && el.id.startsWith("window-")) return null;
    const oy = getComputedStyle(el).overflowY;
    if ((oy === "auto" || oy === "scroll") && el.closest("[id^=window-]")) return el;
    el = el.parentElement;
  }
  return null;
};

export function initRubberBand() {
  let el: HTMLElement | null = null;
  let sx = 0, sy = 0, top = false, bot = false, mode: "" | "pull" | "native" = "", off = 0;

  const down = (e: TouchEvent) => {
    el = null; mode = "";
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    if (t.clientX < 24) return;
    const tg = e.target as HTMLElement;
    if (tg.tagName === "CANVAS" || tg.closest("[data-no-bounce]") || tg.tagName === "INPUT" || tg.tagName === "TEXTAREA") return;
    el = findScroller(e.target);
    if (!el) return;
    el.style.transition = "none";
    sx = t.clientX; sy = t.clientY;
    top = el.scrollTop <= 0;
    bot = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
  };
  const move = (e: TouchEvent) => {
    if (!el) return;
    const t = e.touches[0];
    const dy = t.clientY - sy, dx = t.clientX - sx;
    if (mode === "") {
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 6) { el = null; return; }
      if (Math.abs(dy) < 4) return;
      mode = (dy > 0 && top) || (dy < 0 && bot) ? "pull" : "native";
    }
    if (mode !== "pull") return;
    // content that does not reach the edge after pulling back: stop the pull
    if ((dy > 0 && !top) || (dy < 0 && !bot)) { off = 0; el.style.transform = ""; return; }
    if (e.cancelable) e.preventDefault();
    // if the pull reverses past the start, hand back to native scroll
    off = dy > 0 ? damp(dy) : -damp(-dy);
    el.style.transform = `translate3d(0,${off}px,0)`;
  };
  const up = () => {
    if (!el) return;
    if (mode === "pull" && off !== 0) {
      el.style.transition = "transform .5s cubic-bezier(.2,.9,.3,1)";
      el.style.transform = "";
    } else el.style.transition = "";
    el = null; mode = ""; off = 0;
  };
  document.addEventListener("touchstart", down, { passive: true });
  document.addEventListener("touchmove", move, { passive: false });
  document.addEventListener("touchend", up, { passive: true });
  document.addEventListener("touchcancel", up, { passive: true });
  return () => {
    document.removeEventListener("touchstart", down);
    document.removeEventListener("touchmove", move);
    document.removeEventListener("touchend", up);
    document.removeEventListener("touchcancel", up);
  };
}
