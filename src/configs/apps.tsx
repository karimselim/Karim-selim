import { lazy } from "react";
import type { AppsData } from "~/types";
import { CalIcon, RemindersIcon, ClockAppIcon, CalcAppIcon } from "~/components/portfolio/PageIcons";

// App windows load on demand so the first paint ships only the shell. preloadApps() warms them when the browser is idle.
const loaders = {
  Bear: () => import("~/components/apps/Bear"),
  Safari: () => import("~/components/apps/Safari"),
  Typora: () => import("~/components/apps/Typora"),
  Terminal: () => import("~/components/apps/Terminal"),
  MailView: () => import("~/components/portfolio/MailView"),
  CvView: () => import("~/components/portfolio/CvView"),
  BooksApp: () => import("~/components/portfolio/BooksApp"),
  CalcView: () => import("~/components/portfolio/CalcView"),
  ClockView: () => import("~/components/portfolio/ClockView"),
  SkillsView: () => import("~/components/portfolio/SkillsView"),
  IosViews: () => import("~/components/portfolio/IosViews")
};
const Bear = lazy(loaders.Bear);
const Safari = lazy(loaders.Safari);
const Typora = lazy(loaders.Typora);
const Terminal = lazy(loaders.Terminal);
const MailView = lazy(loaders.MailView);
const CvView = lazy(loaders.CvView);
const BooksApp = lazy(loaders.BooksApp);
const CalcView = lazy(loaders.CalcView);
const ClockView = lazy(loaders.ClockView);
const SkillsView = lazy(loaders.SkillsView);
const CalendarView = lazy(() => loaders.IosViews().then((m) => ({ default: m.CalendarView })));
const SettingsView = lazy(() => loaders.IosViews().then((m) => ({ default: m.SettingsView })));

export const preloadApps = () => {
  const run = () => Object.values(loaders).forEach((l) => l().catch(() => undefined));
  const w = window as any;
  if (w.requestIdleCallback) setTimeout(() => w.requestIdleCallback(run, { timeout: 4000 }), 3000);
  else setTimeout(run, 5000);
};

const Vs = () => (
  <iframe
    className="size-full bg-[#1e1e1e]"
    src="https://github1s.com/karimselim/Vendure-Testing/blob/main/tests/api/auth/login.spec.ts"
    title="VS Code"
  />
);

const apps: AppsData[] = [
  { id: "launchpad", title: "Launchpad", desktop: false, img: "img/icons/launchpad.png" },
  { id: "bear", title: "Bear", desktop: true, laptopOnly: true, width: 860, height: 500, show: true, y: -40, img: "img/icons/bear.webp", content: <Bear /> },
  { id: "profile", title: "Profile", desktop: true, phoneOnly: true, width: 860, height: 500, img: "img/ios-phone/notes.webp", content: <Bear section={0} /> },
  { id: "cases", title: "Case studies", desktop: true, phoneOnly: true, width: 860, height: 500, img: "img/ios-phone/books.webp", content: <BooksApp /> },
  { id: "cv", title: "CV", desktop: true, phoneOnly: true, width: 600, height: 700, img: "img/ios-phone/files.webp", content: <CvView /> },
  { id: "safari", title: "Safari", desktop: true, width: 1024, minWidth: 375, minHeight: 200, x: -20, img: "img/icons/safari.png", imgPhone: "img/ios-phone/safari.webp", content: <Safari /> },
  { id: "typora", title: "Typora", desktop: true, width: 600, height: 580, y: -20, img: "img/icons/typora.webp", imgPhone: "img/ios-phone/typora.png", content: <Typora /> },
  { id: "settings", title: "Settings", desktop: true, phoneOnly: true, width: 400, height: 480, img: "img/icons/settings.webp", content: <SettingsView /> },
  { id: "vscode", title: "VS Code", desktop: true, width: 900, height: 600, x: 80, y: -30, img: "img/icons/vscode.png", content: <Vs /> },
  { id: "mail", title: "Mail", desktop: true, width: 560, height: 420, x: -60, y: 20, img: "img/icons/mail.webp", imgPhone: "img/ios-phone/mail.webp", content: <MailView /> },
  { id: "terminal", title: "Terminal", desktop: true, img: "img/icons/terminal.png", content: <Terminal /> },
  { id: "github", title: "GitHub", desktop: false, img: "img/icons/github.png", imgPhone: "img/ios-phone/github.webp", link: "https://github.com/karimselim" },
  { id: "linkedin", title: "LinkedIn", desktop: false, img: "img/icons/linkedin.svg", imgPhone: "img/ios-phone/linkedin.webp", link: "https://linkedin.com/in/karim-selim-qa" },
  { id: "experience", title: "Experience", desktop: true, phoneOnly: true, page: 2, width: 400, height: 480, img: "img/ios26/calendar.webp", iconComp: CalIcon, content: <CalendarView /> },
  { id: "skills", title: "Skills", desktop: true, phoneOnly: true, page: 2, width: 400, height: 480, img: "img/ios-phone/skills.svg", iconComp: RemindersIcon, content: <SkillsView /> },
  { id: "clock", title: "Clock", desktop: true, phoneOnly: true, page: 2, width: 400, height: 480, img: "img/ios26/clock.webp", iconComp: ClockAppIcon, content: <ClockView /> },
  { id: "calculator", title: "Calculator", desktop: true, phoneOnly: true, page: 2, width: 400, height: 480, img: "img/ios-phone/calculator.svg", iconComp: CalcAppIcon, content: <CalcView /> }
];

export default apps;
