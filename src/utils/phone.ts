// A phone is any narrow viewport, or a short touchscreen one (a phone held
// sideways). Landscape phones keep the simple phone UI; desktop windows and
// iPads keep the macOS experience.
export const isPhoneViewport = (): boolean => {
  if (typeof window === "undefined") return false;
  const coarse = typeof navigator !== "undefined" && navigator.maxTouchPoints > 0;
  return window.innerWidth < 768 || (coarse && window.innerHeight < 500);
};
