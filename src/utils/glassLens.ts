// Real Liquid Glass lens for Chromium: an SVG displacement map used inside backdrop-filter bends the pixels behind
// a glass surface near its edges. Safari/iOS cannot reference an SVG filter from backdrop-filter, so there the
// CSS material (blur, saturation, specular rim, inner glow) in ios26.css is all you get.
const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

const makeMap = (bezel: number): string => {
  const N = 256;
  const c = document.createElement("canvas");
  c.width = c.height = N;
  const g = c.getContext("2d")!;
  const img = g.createImageData(N, N);
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const u = (x / (N - 1)) * 2 - 1, v = (y / (N - 1)) * 2 - 1;
      const f = (a: number) => {
        const d = Math.abs(a);
        if (d < 1 - bezel) return 0;
        const t = (d - (1 - bezel)) / bezel; // 0 at the inner edge of the bezel, 1 at the rim
        return Math.sign(a) * t * t; // light from outside the glass is pulled in at the rim
      };
      const i = (y * N + x) * 4;
      img.data[i] = 128 + 127 * f(u);
      img.data[i + 1] = 128 + 127 * f(v);
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  return c.toDataURL("image/png");
};

export const initGlassLens = (): void => {
  if (typeof document === "undefined" || document.getElementById("lg-lens-defs")) return;
  const chromium = !!(navigator as any).userAgentData?.brands?.some((b: any) => /Chromium/.test(b.brand)) || /Chrome\//.test(navigator.userAgent);
  if (!chromium || isIOS()) return;
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.id = "lg-lens-defs";
  svg.setAttribute("width", "0");
  svg.setAttribute("height", "0");
  svg.style.cssText = "position:absolute;pointer-events:none";
  const mk = (id: string, bezel: number, scale: number) =>
    `<filter id="${id}" x="0" y="0" width="1" height="1" primitiveUnits="objectBoundingBox" color-interpolation-filters="sRGB"><feImage href="${makeMap(bezel)}" x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="${scale}" xChannelSelector="R" yChannelSelector="G"/></filter>`;
  svg.innerHTML = `<defs>${mk("lg-lens-l", 0.16, 0.1)}${mk("lg-lens-s", 0.4, 0.34)}</defs>`;
  document.body.appendChild(svg);
  document.documentElement.classList.add("lens");
};
