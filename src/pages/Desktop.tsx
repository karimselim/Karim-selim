import React from "react";
import { isPhoneViewport } from "~/utils/phone";
import { apps, wallpapers } from "~/configs";
import { minMarginY, isFullScreen } from "~/utils";
import { session } from "~/stores/session";
import { initGlassLens } from "~/utils/glassLens";
import { initRubberBand } from "~/utils/rubberband";
import { phoneZoom } from "~/utils/phoneZoom";
import PhoneHome from "~/components/PhoneHome";
import PhoneAlarmRinger from "~/components/portfolio/PhoneAlarmRinger";
import { startAlarmEngine } from "~/components/portfolio/alarmStore";
import type { MacActions } from "~/types";

interface DesktopState {
  showApps: {
    [key: string]: boolean;
  };
  appsZ: {
    [key: string]: number;
  };
  maxApps: {
    [key: string]: boolean;
  };
  minApps: {
    [key: string]: boolean;
  };
  maxZ: number;
  showLaunchpad: boolean;
  currentTitle: string;
  hideDockAndTopbar: boolean;
  spotlight: boolean;
}

// The laptop dock (and its animation library) is not needed on phones, so it loads as its own chunk.
const Dock = React.lazy(() => import("~/components/dock/Dock"));

export default function Desktop(props: MacActions) {
  const [state, setState] = useState(() => (session.desktop ? { ...session.desktop, minApps: {}, showLaunchpad: false, spotlight: false } : {
    showApps: {},
    appsZ: {},
    maxApps: {},
    minApps: {},
    maxZ: 2,
    showLaunchpad: false,
    currentTitle: "Finder",
    hideDockAndTopbar: false,
    spotlight: false
  }) as DesktopState);
  const hadSession = useRef(!!session.desktop);
  useEffect(() => { session.desktop = state; }, [state]);

  const [spotlightBtnRef, setSpotlightBtnRef] =
    useState<React.RefObject<HTMLDivElement> | null>(null);

  const { winWidth } = useWindowSize();
  const isPhone = isPhoneViewport();
  // Crossing the phone/laptop breakpoint while the page is open: the windows have to change shape
  // with the viewport, so the phone view maximizes whatever is open and the laptop view puts the
  // windows back. Without this a Mac window (title bar, traffic lights) stayed on the phone view.
  const wasPhone = useRef(isPhone);
  useEffect(() => {
    if (wasPhone.current === isPhone) return;
    wasPhone.current = isPhone;
    setState((prev) => {
      const maxApps = { ...prev.maxApps };
      // only apps that render on a phone count, or a laptop-only window would leave the home screen dimmed
      for (const app of apps) if (prev.showApps[app.id]) maxApps[app.id] = isPhone && !app.laptopOnly;
      return { ...prev, maxApps, hideDockAndTopbar: false, showLaunchpad: false, spotlight: false, currentTitle: isPhone ? prev.currentTitle : "Finder" };
    });
  }, [isPhone]);
  React.useEffect(() => { if (isPhone) initGlassLens(); }, [isPhone]);
  // alarms tick in the background, outside the Clock app, so they ring over any screen
  React.useEffect(() => (isPhone ? startAlarmEngine() : undefined), [isPhone]);
  const anyMax = apps.some((a) => state.maxApps[a.id] && state.showApps[a.id] && !state.minApps[a.id]);
  // iPhone-style home gesture: tap the home indicator to send every window down
  const goHome = (): void => {
    apps.forEach((a) => {
      if (a.desktop && state.showApps[a.id] && !state.minApps[a.id]) minimizeApp(a.id);
    });
  };

  // phone gestures: swipe right from the left edge, or up from the bottom edge, to go back home
  const homeRef = useRef<() => void>(() => {});
  homeRef.current = anyMax ? goHome : () => {};
  // swipe from the left edge = the app's own back button; an app with no deeper level lets it fall through to going home
  const backRef = useRef<() => void>(() => {});
  backRef.current = anyMax
    ? () => {
        const ev = new CustomEvent("phone-back", { detail: { handled: false } });
        window.dispatchEvent(ev);
        if (!ev.detail.handled) goHome();
      }
    : () => {};
  useEffect(() => {
    if (!isPhone) return;
    let st: { x: number; y: number; mode: string } | null = null;
    const down = (e: TouchEvent) => {
      const t = e.touches[0];
      st = { x: t.clientX, y: t.clientY, mode: t.clientX < 28 ? "back" : t.clientY > window.innerHeight - 36 ? "home" : "" };
    };
    const up = (e: TouchEvent) => {
      if (!st || !st.mode) { st = null; return; }
      const t = e.changedTouches[0];
      const dx = t.clientX - st.x, dy = t.clientY - st.y;
      if ((st.mode === "back" && dx > 60 && Math.abs(dy) < 80)) backRef.current();
      else if (st.mode === "home" && dy < -50 && Math.abs(dx) < 120) homeRef.current();
      st = null;
    };
    const onHome = () => homeRef.current();
    window.addEventListener("phone-home", onHome);
    document.addEventListener("touchstart", down, { passive: true });
    document.addEventListener("touchend", up, { passive: true });
    return () => { window.removeEventListener("phone-home", onHome); document.removeEventListener("touchstart", down); document.removeEventListener("touchend", up); };
  }, [isPhone]);
  React.useEffect(() => (isPhone ? initRubberBand() : undefined), [isPhone]);

  const { fullscreen, toggleFullScreen } = useStore((st) => ({ fullscreen: st.fullscreen, toggleFullScreen: st.toggleFullScreen }));
  const { dark, brightness } = useStore((state) => ({
    dark: state.dark,
    brightness: state.brightness
  }));

  const getAppsData = (): void => {
    let showApps = {},
      appsZ = {},
      maxApps = {},
      minApps = {};

    apps.forEach((app) => {
      showApps = {
        ...showApps,
        [app.id]: isPhoneViewport() ? false : !!app.show
      };
      appsZ = {
        ...appsZ,
        [app.id]: 2
      };
      maxApps = {
        ...maxApps,
        [app.id]: false
      };
      minApps = {
        ...minApps,
        [app.id]: false
      };
    });

    setState((prev) => ({ ...prev, showApps, appsZ, maxApps, minApps, hideDockAndTopbar: false, showLaunchpad: false, spotlight: false }));
  };

  useEffect(() => {
    if (!hadSession.current) getAppsData();
  }, []);

  const bgMinned = useRef<string[]>([]);
  const menuWasOpen = useRef(false);
  const bgTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isBg = (e: React.MouseEvent) =>
    e.target === e.currentTarget || (e.target as HTMLElement).classList.contains("window-bound");
  const toggleAll = () => {
    const upNow = apps
      .filter((a) => a.desktop && state.showApps[a.id] && !state.minApps[a.id])
      .map((a) => a.id);
    if (upNow.length > 0) {
      // windows are up: a background click sends everything down, even if some
      // windows were already minimized by hand
      upNow.forEach((id) => minimizeApp(id));
      bgMinned.current = [...new Set([...bgMinned.current, ...upNow])];
    } else {
      const ids = bgMinned.current.filter((id) => state.showApps[id] && state.minApps[id]);
      bgMinned.current = [];
      ids.forEach((id) => openApp(id));
    }
  };
  const downOnBg = useRef(false);
  const bgPress = useRef({ t: 0, x: 0, y: 0 });
  // a real click is quick and still: ignore long presses (>300ms) and drags
  const isRealClick = (e: React.MouseEvent) => {
    const dt = Date.now() - bgPress.current.t;
    const moved = Math.hypot(e.clientX - bgPress.current.x, e.clientY - bgPress.current.y);
    return dt <= 300 && moved <= 6;
  };
  const onBackground = (e: React.MouseEvent) => {
    if (!isBg(e) || !downOnBg.current) return;
    if (!isRealClick(e)) return;
    if (e.detail > 1) {
      // second click of a double click: cancel the pending minimize/restore
      if (bgTimer.current) clearTimeout(bgTimer.current);
      bgTimer.current = null;
      return;
    }
    if (menuWasOpen.current) { menuWasOpen.current = false; return; }
    bgTimer.current = setTimeout(toggleAll, 240);
  };
  const onBackgroundDouble = (e: React.MouseEvent) => {
    if (!isBg(e) || !downOnBg.current) return;
    if (!isRealClick(e)) return;
    if (bgTimer.current) clearTimeout(bgTimer.current);
    bgTimer.current = null;
    toggleFullScreen(!isFullScreen());
  };

  const toggleLaunchpad = (target: boolean): void => {
    const r = document.querySelector(`#launchpad`) as HTMLElement;
    if (target) {
      r.style.transform = "scale(1)";
      r.style.transition = "ease-in 0.2s";
    } else {
      r.style.transform = "scale(1.1)";
      r.style.transition = "ease-out 0.2s";
    }

    setState((prev) => ({ ...prev, showLaunchpad: target }));
  };

  const toggleSpotlight = (): void => {
    setState((prev) => ({ ...prev, spotlight: !prev.spotlight }));
  };

  const setWindowPosition = (id: string): void => {
    const r = document.querySelector(`#window-${id}`) as HTMLElement;
    const rect = r.getBoundingClientRect();
    r.style.setProperty(
      "--window-transform-x",
      // "+ window.innerWidth" because of the boundary for windows
      (window.innerWidth + rect.x).toFixed(1).toString() + "px"
    );
    r.style.setProperty(
      "--window-transform-y",
      // "- minMarginY" because of the boundary for windows
      (rect.y - minMarginY).toFixed(1).toString() + "px"
    );
  };

  const setAppMax = (id: string, target?: boolean): void => {
    setState((prev) => ({
      ...prev,
      maxApps: { ...prev.maxApps, [id]: target === undefined ? !prev.maxApps[id] : target },
      // on phones the dock and top bar stay reachable over a maximized window, like iPadOS
      hideDockAndTopbar: !isPhoneViewport() && (target === undefined ? !prev.maxApps[id] : target)
    }));
  };

  const setAppMin = (id: string, target?: boolean): void => {
    setState((prev) => ({
      ...prev,
      minApps: { ...prev.minApps, [id]: target === undefined ? !prev.minApps[id] : target }
    }));
  };

  const minimizeApp = (id: string): void => {
    setWindowPosition(id);

    // get the corrosponding dock icon's position
    const title = apps.find((a) => a.id === id)?.title ?? "";
    let r = (document.querySelector(`#dock-${id}`) ?? document.querySelector(`button[aria-label="${title}"]`)) as HTMLElement | null;
    if (!r) { setAppMin(id, true); return; }
    const dockAppRect = (r.querySelector("img") ?? r).getBoundingClientRect();

    if (isPhoneViewport()) {
      // iPhone-style exit: the app falls back into its icon, the home screen settles back in
      // start the animation first, then flip state a frame later so the render does not delay its first frame
      phoneZoom(id, title, "close");
      requestAnimationFrame(() => setAppMin(id, true));
      return;
    }

    r = document.querySelector(`#window-${id}`) as HTMLElement;
    // const appRect = r.getBoundingClientRect();
    const posY = window.innerHeight - r.offsetHeight / 2 - minMarginY;
    // "+ window.innerWidth" because of the boundary for windows
    const posX = window.innerWidth + dockAppRect.x - r.offsetWidth / 2 + 25;

    // genie-style: squeeze toward the dock icon while moving down and shrinking
    r.style.transformOrigin = "50% 100%";
    r.style.clipPath = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";
    void r.offsetWidth;
    r.style.transition =
      "transform .65s cubic-bezier(.5,0,.75,0), clip-path .65s cubic-bezier(.5,0,.75,0), opacity .2s ease .45s, visibility 0s linear .65s";
    r.style.transform = `translate(${posX}px, ${posY}px) scale(0.12)`;
    r.style.clipPath = "polygon(38% 0%, 62% 0%, 56% 100%, 44% 100%)";

    // add it to the minimized app list
    setAppMin(id, true);
  };

  const closeApp = (id: string): void => {
    setAppMax(id, false);
    setState((prev) => ({
      ...prev,
      showApps: { ...prev.showApps, [id]: false },
      hideDockAndTopbar: false
    }));
  };

  const openApp = (id: string): void => {
    // on phone-sized screens every app opens maximized, like an iOS app
    if (isPhoneViewport() && !state.maxApps[id]) setAppMax(id, true);
    // get the title of the currently opened app
    const currentApp = apps.find((app) => {
      return app.id === id;
    });
    if (currentApp === undefined) {
      throw new TypeError(`App ${id} is undefined.`);
    }

    const wasMin = !!state.minApps[id];
    setState((prev) => {
      const maxZ = Math.max(prev.maxZ, ...Object.values(prev.appsZ).map(Number)) + 1;
      return {
        ...prev,
        showApps: { ...prev.showApps, [id]: true },
        appsZ: { ...prev.appsZ, [id]: maxZ },
        maxZ: maxZ,
        currentTitle: currentApp.title,
        showLaunchpad: false,
        minApps: wasMin ? { ...prev.minApps, [id]: false } : prev.minApps
      };
    });

    // if the app has already been shown but minimized
    if (wasMin && isPhoneViewport()) {
      requestAnimationFrame(() => phoneZoom(id, currentApp.title, "open"));
    } else if (wasMin) {
      // move to window's last position
      const r = document.querySelector(`#window-${id}`) as HTMLElement;
      r.style.transform = `translate(${r.style.getPropertyValue(
        "--window-transform-x"
      )}, ${r.style.getPropertyValue("--window-transform-y")}) scale(1)`;
      r.style.transformOrigin = "50% 100%";
      r.style.transition =
        "transform .55s cubic-bezier(.2,.9,.25,1), clip-path .55s cubic-bezier(.2,.9,.25,1), opacity .15s ease";
      r.style.clipPath = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";
      setTimeout(() => { r.style.clipPath = ""; r.style.transformOrigin = ""; }, 600);
    }
  };

  const renderAppWindows = () => {
    return apps.map((app) => {
      // laptop-only windows never render in the phone view, and phone-only apps never on the laptop
      const fits = isPhone ? !app.laptopOnly : !app.phoneOnly;
      if (app.desktop && state.showApps[app.id] && fits) {
        const props = {
          id: app.id,
          title: app.title,
          width: app.width,
          height: app.height,
          minWidth: app.minWidth,
          minHeight: app.minHeight,
          aspectRatio: app.aspectRatio,
          x: app.x,
          y: app.y,
          z: state.appsZ[app.id],
          max: state.maxApps[app.id],
          min: state.minApps[app.id],
          close: closeApp,
          setMax: setAppMax,
          setMin: minimizeApp,
          focus: openApp
        };

        return (
          <AppWindow key={`desktop-app-${app.id}`} {...props}>
            <React.Suspense fallback={null}>{app.content}</React.Suspense>
          </AppWindow>
        );
      } else {
        return <div key={`desktop-app-${app.id}`} />;
      }
    });
  };

  return (
    <div
      role="main"
      aria-label="Karim Selim portfolio"
      onClick={onBackground}
      onDoubleClick={onBackgroundDouble}
      onMouseDownCapture={(e) => {
        downOnBg.current = isBg(e);
        bgPress.current = { t: Date.now(), x: e.clientX, y: e.clientY };
        menuWasOpen.current =
          !!document.querySelector(".menu-box, .shadow-menu") || state.spotlight || state.showLaunchpad;
      }}
      className="size-full overflow-hidden bg-center bg-cover"
      style={{
        backgroundImage: `url(${dark ? (isPhone ? wallpapers.nightPhone : wallpapers.night) : (isPhone ? wallpapers.dayPhone : wallpapers.day)})`,
        filter: `brightness( ${isPhone ? 50 + (brightness as number) * 0.625 : (brightness as number) * 0.7 + 50}% )`
      }}
    >
      {/* Top Menu Bar */}
      {isPhone ? null : (
        <TopBar
          title={state.currentTitle}
          setLogin={props.setLogin}
          shutMac={props.shutMac}
          sleepMac={props.sleepMac}
          restartMac={props.restartMac}
          toggleSpotlight={toggleSpotlight}
          hide={state.hideDockAndTopbar}
          setSpotlightBtnRef={setSpotlightBtnRef}
        />
      )}

      {/* Desktop Apps */}
      <div className="window-bound z-10 absolute" style={{ top: minMarginY }}>
        {renderAppWindows()}
      </div>

      {/* Spotlight */}
      {state.spotlight && (
        <Spotlight
          openApp={openApp}
          toggleLaunchpad={toggleLaunchpad}
          toggleSpotlight={toggleSpotlight}
          btnRef={spotlightBtnRef as React.RefObject<HTMLDivElement>}
        />
      )}

      {/* Launchpad */}
      <Launchpad show={state.showLaunchpad} toggleLaunchpad={toggleLaunchpad} openApp={openApp} />

      {/* Dock on laptops, icon grid on phones */}
      {isPhone ? (
        <PhoneHome open={openApp} active={!anyMax} />
      ) : (
        <React.Suspense fallback={null}><Dock
          open={openApp}
          showApps={state.showApps}
          showLaunchpad={state.showLaunchpad}
          toggleLaunchpad={toggleLaunchpad}
          hide={state.hideDockAndTopbar}
        /></React.Suspense>
      )}

      {isPhone && <PhoneAlarmRinger />}

      {isPhone && anyMax && (
        <div className="fixed inset-x-0 bottom-0 z-50 flex justify-center pb-1.5 pointer-events-none">
          <div
            className={`w-36 h-1 rounded-full shadow-md pointer-events-auto cursor-pointer ${dark ? "bg-white" : "bg-black/70"}`}
            style={{ marginBottom: "env(safe-area-inset-bottom)" }}
            onClick={goHome}
          />
        </div>
      )}
    </div>
  );
}
