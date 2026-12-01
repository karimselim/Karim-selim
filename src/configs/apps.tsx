import type { AppsData } from "~/types";
const Vs = () => (<iframe className="size-full bg-[#1e1e1e]" src="https://github1s.com/karimselim/Vendure-Testing/blob/main/tests/api/auth/login.spec.ts" title="VS Code" />);
import {
  AboutView,
  CasesView,
  ExperienceView,
  SkillsView,
  ContactView,
  CVView
} from "~/components/portfolio/Views";

const apps: AppsData[] = [
  { id: "launchpad", title: "Launchpad", desktop: false, img: "img/icons/launchpad.png" },
  { id: "about", title: "About", desktop: true, width: 640, height: 480, show: true, x: -120, y: -20, img: "img/icons/bear.png", content: <AboutView /> },
  { id: "cases", title: "Case studies", desktop: true, width: 760, height: 560, x: 40, y: 10, img: "img/icons/safari.png", content: <CasesView /> },
  { id: "experience", title: "Experience", desktop: true, width: 620, height: 460, x: 0, y: 0, img: "img/icons/skills.png", content: <ExperienceView /> },
  { id: "skills", title: "Skills", desktop: true, width: 620, height: 460, x: 20, y: 20, img: "img/icons/cv.png", content: <SkillsView /> },
  { id: "cv", title: "CV", desktop: true, width: 600, height: 560, x: 60, y: 0, img: "img/icons/typora.png", content: <CVView /> },
  { id: "contact", title: "Contact", desktop: true, width: 480, height: 420, x: -40, y: 30, img: "img/icons/mail.png", content: <ContactView /> },
  { id: "vscode", title: "VS Code", desktop: true, width: 920, height: 580, x: 30, y: -10, img: "img/icons/vscode.png", content: <Vs /> },
  { id: "terminal", title: "Terminal", desktop: true, img: "img/icons/terminal.png", content: <Terminal /> },
  { id: "github", title: "GitHub", desktop: false, img: "img/icons/github.png", link: "https://github.com/karimselim" }
];

export default apps;
