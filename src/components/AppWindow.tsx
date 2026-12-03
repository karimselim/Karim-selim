import React, { useEffect, useRef, useState } from "react";
import { isPhoneViewport } from "~/utils/phone";
import { phoneZoom } from "~/utils/phoneZoom";
import { Rnd } from "react-rnd";
import { minMarginX, minMarginY, appBarHeight } from "~/utils";
import { session } from "~/stores/session";

const minTopPx = 42; // menu bar is 32px
const minGapY = 10; // keep the title bar clearly below the menu bar

const FullIcon = ({ size }: { size: number }) => (
  <svg
    className="icon"
    viewBox="0 0 13 13"
    width={size}
    height={size}
    xmlns="http://www.w3.org/2000/svg"
    fillRule="evenodd"
    clipRule="evenodd"
    strokeLinejoin="round"
    strokeMiterlimit={2}
  >
    <path d="M9.26 12.03L.006 2.73v9.3H9.26zM2.735.012l9.3 9.3v-9.3h-9.3z" />
  </svg>
);

const ExitFullIcon = ({ size }: { size: number }) => (
  <svg
    className="icon"
    viewBox="0 0 19 19"
    width={size}
    height={size}
    xmlns="http://www.w3.org/2000/svg"
    fillRule="evenodd"
    clipRule="evenodd"
    strokeLinejoin="round"
    strokeMiterlimit={2}
  >
    <path d="M18.373 9.23L9.75.606V9.23h8.624zM.6 9.742l8.623 8.624V9.742H.599z" />
  </svg>
);

interface TrafficProps {
  id: string;
  max: boolean;
  aspectRatio?: number;
  setMax: (id: string, target?: boolean) => void;
  setMin: (id: string) => void;
  close: (id: string) => void;
}

interface WindowProps extends TrafficProps {
  title: string;
  min: boolean;
  width?: number;
  height?: number;
  minWidth?: number;
  minHeight?: number;
  x?: number;
  y?: number;
  z: number;
  focus: (id: string) => void;
  children: React.ReactNode;
}

interface WindowState {
  width: number;
  height: number;
  x: number;
  y: number;
}

const Btn = ({ bg, bd, onClick, children, disabled, label }: any) => (
  <button
    className="tl-btn"
    aria-label={label}
    type="button"
    style={{ background: disabled ? "#ccc" : bg, borderColor: disabled ? "#bbb" : bd }}
    // act on press so the first click works even on a back window
    onMouseDown={(e) => {
      e.stopPropagation();
      if (!disabled && e.button === 0) onClick(e);
    }}
    onClick={(e) => {
      e.stopPropagation();
      if (e.detail === 0 && !disabled) onClick(e); // keyboard activation
    }}
    disabled={disabled}
  >
    {children}
  </button>
);

const TrafficLights = ({ id, close, aspectRatio, max, setMax, setMin }: TrafficProps) => {
  const disableMax = aspectRatio !== undefined;

  const closeWindow = (e: React.MouseEvent | React.TouchEvent): void => {
    e.stopPropagation();
    close(id);
  };

  const g = { width: 8, height: 8, viewBox: "0 0 8 8", className: "icon", fill: "none", strokeWidth: 1.3, strokeLinecap: "round" as const };
  return (
    <div className="traffic-lights flex flex-row absolute left-0 space-x-2 pl-2 mt-1.5">
      <Btn label="Close window" bg="#ff5f57" bd="#e2463f" onClick={closeWindow}>
        <svg {...g} stroke="#4d0000"><path d="M1.2 1.2l5.6 5.6M6.8 1.2L1.2 6.8" /></svg>
      </Btn>
      <Btn label="Minimize window" bg="#febc2e" bd="#dfa123" onClick={() => setMin(id)} disabled={max}>
        <svg {...g} stroke="#985600"><path d="M1 4h6" /></svg>
      </Btn>
      <Btn label="Zoom window" bg="#28c840" bd="#1aab29" onClick={() => setMax(id)} disabled={disableMax}>
        {max ? (
          <svg {...g} stroke="#006500"><path d="M1.2 4.8h2v2M6.8 3.2h-2v-2" /></svg>
        ) : (
          <svg width="8" height="8" viewBox="0 0 8 8" className="icon" fill="#006500"><path d="M1 1h4L1 5zM7 7H3l4-4z" /></svg>
        )}
      </Btn>
    </div>
  );
};

const Window = (props: WindowProps) => {
  const dockSize = useStore((state) => state.dockSize);
  const { winWidth, winHeight } = useWindowSize();

  const initWidth = Math.min(winWidth, props.width || 640);
  const initHeight = Math.min(winHeight - minMarginY - dockSize - 30, props.height || 400);

  const [state, setState] = useState<WindowState>(session.geo[props.id] ?? {
    width: initWidth,
    height: initHeight,
    // "+ winWidth" because of the boundary for windows
    x: winWidth + (winWidth - initWidth) / 2 + (props.x || 0),
    // "- minMarginY" because of the boundary for windows
    y: Math.max(minGapY, (winHeight - initHeight - dockSize - minMarginY) / 2 + (props.y || 0))
  });
  useEffect(() => { session.geo[props.id] = state; }, [state]);
  const prevWin = useRef({ w: winWidth, h: winHeight });
  useEffect(() => {
    const { w: pw, h: ph } = prevWin.current;
    prevWin.current = { w: winWidth, h: winHeight };
    if (pw === winWidth && ph === winHeight) return;
    setState((s) => {
      const width = Math.min(winWidth, s.width);
      const height = Math.min(winHeight, s.height);
      // keep the window's center at the same relative spot when the viewport
      // changes (full screen on/off, window resize), then clamp below the menu bar
      const cx = ((s.x - pw + s.width / 2) / pw) * winWidth;
      const cy = ((s.y + s.height / 2) / ph) * winHeight;
      return {
        ...s,
        width,
        height,
        x: winWidth + cx - width / 2,
        y: Math.max(minGapY, cy - height / 2)
      };
    });
  }, [winWidth, winHeight]);

  const [, force] = useState(0);
  const lastMax = useRef(props.max);
  const animating = useRef(false);
  if (lastMax.current !== props.max) {
    lastMax.current = props.max;
    animating.current = true;
  }
  useEffect(() => {
    if (!animating.current) return;
    const t = setTimeout(() => { animating.current = false; force((n) => n + 1); }, 650);
    return () => clearTimeout(t);
  }, [props.max]);
  const anim = animating.current;

  const round = props.max ? "rounded-none" : "rounded-lg";
  const minimized = props.min
    ? "opacity-0 invisible transition-opacity duration-300"
    : "";
  const border = props.max ? "" : "border border-gray-500/30";
  // on phones a maximized window sits below the menu bar (which stays visible) instead of under it
  const mobWin = isPhoneViewport();
  const width = props.max ? winWidth : state.width;
  const height = props.max ? winHeight : state.height;
  const disableMax = props.aspectRatio !== undefined;

  // open/close animation lives on an inner wrapper so it never disturbs the window's position
  const [animateOpen, setAnimateOpen] = useState(() => !session.live[props.id]);
  // always drop the animation class once it should be done, so a stalled animation can never leave the window half-scaled
  useEffect(() => {
    if (!animateOpen) return;
    const t = setTimeout(() => setAnimateOpen(false), 300);
    return () => clearTimeout(t);
  }, []);
  const [closing, setClosing] = useState(false);
  useEffect(() => { session.live[props.id] = true; }, []);
  // phones: first open zooms out of the tapped icon like iOS
  useEffect(() => { if (mobWin && animateOpen) requestAnimationFrame(() => phoneZoom(props.id, props.title, "open")); }, []);
  const requestClose = (id: string) => {
    if (closing) return;
    setClosing(true);
    setTimeout(() => { delete session.live[props.id]; props.close(id); }, 200);
  };

  const children = React.cloneElement(props.children as React.ReactElement, {
    width: width
  });

  return (
    <Rnd
      size={{
        width: width,
        height: height
      }}
      position={{
        x: props.max
          ? winWidth // because of boundary
          : Math.min(
              // "winWidth * 2" because of the boundary for windows
              winWidth * 2 - minMarginX,
              Math.max(
                // "+ winWidth" because we add a boundary for windows
                winWidth - state.width + minMarginX,
                state.x
              )
            ),
        y: props.max
          ? -minMarginY // because of boundary
          : Math.max(
              minGapY, // title bar always below the menu bar
              Math.min(
                winHeight - minMarginY - (dockSize + 15 + minMarginY),
                state.y
              )
            )
      }}
      onDragStop={(e, d) => {
        setState({ ...state, x: d.x, y: d.y });
      }}
      onResizeStop={(e, direction, ref, delta, position) => {
        setState({
          ...state,
          width: parseInt(ref.style.width),
          height: parseInt(ref.style.height),
          ...position
        });
      }}
      minWidth={props.minWidth ? props.minWidth : 200}
      minHeight={props.minHeight ? props.minHeight : 150}
      dragHandleClassName="window-bar"
      cancel=".tl-btn"
      disableDragging={props.max}
      enableResizing={!props.max}
      lockAspectRatio={props.aspectRatio}
      lockAspectRatioExtraHeight={props.aspectRatio ? appBarHeight : undefined}
      style={{ zIndex: props.z, top: 0, left: 0 }}
      onMouseDown={() => props.focus(props.id)}
      className={`${minimized} ${anim ? "win-anim" : ""}`}
      id={`window-${props.id}`}
    >
      <div className={`size-full overflow-hidden ${round} ${border} shadow-lg shadow-black/30 ${closing ? "win-close" : animateOpen && !mobWin ? "win-open" : ""}`}>
      {mobWin ? (
        <div className="window-bar" style={{ height: "env(safe-area-inset-top)" }} />
      ) : (
      <div
        className="window-bar relative h-6 text-center bg-c-200"
        onDoubleClick={() => !disableMax && props.setMax(props.id)}
      >
        <TrafficLights
          id={props.id}
          max={props.max}
          aspectRatio={props.aspectRatio}
          setMax={props.setMax}
          setMin={props.setMin}
          close={requestClose}
        />
        <span className="font-semibold text-c-700">{props.title}</span>
      </div>
      )}
      <div className="innner-window allow-select w-full overflow-y-hidden" style={mobWin ? { height: "calc(100% - env(safe-area-inset-top))" } : undefined}>{children}</div>
      </div>
    </Rnd>
  );
};

export default Window;
