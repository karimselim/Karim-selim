import React from "react";
import { apps, wallpapers } from "~/configs";
import { minMarginY, isFullScreen } from "~/utils";
import { session } from "~/stores/session";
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
        [app.id]: !!app.show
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
    if (bgMinned.current.length === 0) {
      const ids = apps
        .filter((a) => a.desktop && state.showApps[a.id] && !state.minApps[a.id])
        .map((a) => a.id);
      ids.forEach((id) => minimizeApp(id));
      bgMinned.current = ids;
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

    setState({ ...state, showLaunchpad: target });
  };

  const toggleSpotlight = (): void => {
    setState({ ...state, spotlight: !state.spotlight });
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
    const maxApps = state.maxApps;
    if (target === undefined) target = !maxApps[id];
    maxApps[id] = target;
    setState((prev) => ({
      ...prev,
      maxApps: maxApps,
      hideDockAndTopbar: target
    }));
  };

  const setAppMin = (id: string, target?: boolean): void => {
    const minApps = state.minApps;
    if (target === undefined) target = !minApps[id];
    minApps[id] = target;
    setState({
      ...state,
      minApps: minApps
    });
  };

  const minimizeApp = (id: string): void => {
    setWindowPosition(id);

    // get the corrosponding dock icon's position
    let r = document.querySelector(`#dock-${id}`) as HTMLElement;
    const dockAppRect = r.getBoundingClientRect();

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
    const showApps = state.showApps;
    showApps[id] = false;
    setState({
      ...state,
      showApps: showApps,
      hideDockAndTopbar: false
    });
  };

  const openApp = (id: string): void => {
    // add it to the shown app list
    const showApps = state.showApps;
    showApps[id] = true;

    // move to the top (use a maximum z-index)
    const appsZ = state.appsZ;
    const maxZ = Math.max(state.maxZ, ...Object.values(appsZ).map(Number)) + 1;
    appsZ[id] = maxZ;

    // get the title of the currently opened app
    const currentApp = apps.find((app) => {
      return app.id === id;
    });
    if (currentApp === undefined) {
      throw new TypeError(`App ${id} is undefined.`);
    }

    setState({
      ...state,
      showApps: showApps,
      appsZ: appsZ,
      maxZ: maxZ,
      currentTitle: currentApp.title,
      showLaunchpad: false
    });

    const minApps = state.minApps;
    // if the app has already been shown but minimized
    if (minApps[id]) {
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
      // remove it from the minimized app list
      minApps[id] = false;
      setState({ ...state, minApps });
    }
  };

  const renderAppWindows = () => {
    return apps.map((app) => {
      if (app.desktop && state.showApps[app.id]) {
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
            {app.content}
          </AppWindow>
        );
      } else {
        return <div key={`desktop-app-${app.id}`} />;
      }
    });
  };

  return (
    <div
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
        backgroundImage: `url(${dark ? wallpapers.night : wallpapers.day})`,
        filter: `brightness( ${(brightness as number) * 0.7 + 50}% )`
      }}
    >
      {/* Top Menu Bar */}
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

      {/* Dock */}
      <Dock
        open={openApp}
        showApps={state.showApps}
        showLaunchpad={state.showLaunchpad}
        toggleLaunchpad={toggleLaunchpad}
        hide={state.hideDockAndTopbar}
      />
    </div>
  );
}
