// The browser shows a link's URL in the bottom-left corner on hover.
// Move the href into data-href while hovered so nothing is shown, and open it on click.
export const hideLinkStatus = () => {
  const strip = (e: Event) => {
    const a = (e.target as HTMLElement)?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (a) {
      a.dataset.href = a.getAttribute("href") || "";
      a.removeAttribute("href");
    }
  };
  document.addEventListener("mouseover", strip, true);
  document.addEventListener("focusin", strip, true);
  document.addEventListener(
    "click",
    (e) => {
      const a = (e.target as HTMLElement)?.closest?.("a[data-href]") as HTMLAnchorElement | null;
      if (!a) return;
      // anchors routed into the in-app browser handle their own clicks
      if (a.hasAttribute("data-route")) return;
      e.preventDefault();
      const href = a.dataset.href as string;
      if (/^mailto:|^tel:/.test(href)) window.location.href = href;
      else window.open(href, a.target || "_blank", "noopener");
    },
    true
  );
};
