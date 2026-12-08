import React from "react";
import { createRoot } from "react-dom/client";

import Desktop from "~/pages/Desktop";
import Login from "~/pages/Login";
import { isPhoneViewport } from "~/utils/phone";
import Boot from "~/pages/Boot";
import FullscreenBanner from "~/components/portfolio/FullscreenBanner";
import PhoneNotice from "~/components/portfolio/PhoneNotice";
import WelcomeSheet from "~/components/portfolio/WelcomeSheet";
import { preloadApps } from "~/configs/apps";

import "@unocss/reset/tailwind.css";
import "uno.css";
import "~/styles/index.css";
import { hideLinkStatus } from "~/utils/hideLinkStatus";

hideLinkStatus();

export default function App() {
  // The site opens straight on the desktop, with no lock screen first (Karim, Dec 8).
  // Shut down, restart and sleep still come back to it, like macOS.
  const [login, setLogin] = useState<boolean>(true);
  const [booting, setBooting] = useState<boolean>(false);
  const [restart, setRestart] = useState<boolean>(false);
  const [sleep, setSleep] = useState<boolean>(false);

  const shutMac = (e: React.MouseEvent): void => {
    e.stopPropagation();
    setRestart(false);
    setSleep(false);
    setLogin(false);
    setBooting(true);
  };

  const restartMac = (e: React.MouseEvent): void => {
    e.stopPropagation();
    setRestart(true);
    setSleep(false);
    setLogin(false);
    setBooting(true);
  };

  const sleepMac = (e: React.MouseEvent): void => {
    e.stopPropagation();
    setRestart(false);
    setSleep(true);
    setLogin(false);
    setBooting(true);
  };


  if (booting) {
    return <Boot restart={restart} sleep={sleep} setBooting={setBooting} />;
  } else if (login) {
    return (
      <Desktop
        setLogin={setLogin}
        shutMac={shutMac}
        sleepMac={sleepMac}
        restartMac={restartMac}
      />
    );
  } else {
    return (
      <Login
        setLogin={setLogin}
        shutMac={shutMac}
        sleepMac={sleepMac}
        restartMac={restartMac}
      />
    );
  }
}

document.addEventListener("contextmenu", (e) => {
  const t = e.target as HTMLElement;
  if (!(t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement || t.closest?.("[contenteditable=true]") || (isPhoneViewport() && t.closest?.(".allow-select")))) e.preventDefault();
});
document.addEventListener("copy", (e) => {
  const t = e.target as HTMLElement;
  if (!(t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement || t.closest?.("[contenteditable=true]") || (isPhoneViewport() && t.closest?.(".allow-select")))) e.preventDefault();
});

const rootElement = document.getElementById("root") as HTMLElement;
const root = createRoot(rootElement);

root.render(
  <React.StrictMode>
    <App />
    {isPhoneViewport() ? <><WelcomeSheet /><PhoneNotice /></> : <FullscreenBanner />}
  </React.StrictMode>
);

if (document.readyState === "complete") preloadApps();
else window.addEventListener("load", preloadApps, { once: true });

// laptop only: fetch the dock chunk right away so it is there when the desktop appears
if (!isPhoneViewport()) import("~/components/dock/Dock");
