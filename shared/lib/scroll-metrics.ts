// One shared, cached view of the page scroll. Reading scrollHeight inside a
// scroll or frame handler forces layout, so it is measured only on resize,
// on ScrollTrigger refresh and when the page height changes.
export const metrics = {
  max: 1,
  heroEnd: 0.1,
  aboutEnd: 0.2,
  pactStart: 0.8,
};

export const scroll = { progress: 0, y: 0 };

let started = false;

export function measure() {
  if (typeof window === "undefined") return;
  const max = Math.max(
    1,
    document.documentElement.scrollHeight - window.innerHeight,
  );
  const top = (id: string, fallback: number) => {
    const el = document.getElementById(id);
    if (!el) return fallback;
    return el.getBoundingClientRect().top + window.scrollY;
  };
  metrics.max = max;
  metrics.heroEnd = Math.min(0.5, top("about", window.innerHeight) / max);
  metrics.aboutEnd = Math.min(0.7, top("work", window.innerHeight * 2) / max);
  metrics.pactStart = Math.min(
    0.98,
    Math.max(
      metrics.aboutEnd + 0.05,
      (top("skills", max) - window.innerHeight * 1.5) / max,
    ),
  );
  update();
}

function update() {
  scroll.y = window.scrollY;
  scroll.progress = Math.min(Math.max(scroll.y / metrics.max, 0), 1);
}

export function startScrollMetrics(onRefresh?: () => void) {
  if (started || typeof window === "undefined") return () => {};
  started = true;
  const onScroll = () => update();
  const onResize = () => {
    measure();
    onRefresh?.();
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize);
  const ro = new ResizeObserver(onResize);
  ro.observe(document.body);
  measure();
  return () => {
    started = false;
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onResize);
    ro.disconnect();
  };
}
