import type { LaunchpadData } from "~/types";

// Items that are not already in the dock.
const launchpadApps: LaunchpadData[] = [
  { id: "cv", title: "CV", img: "img/lp/cv.svg", appId: "typora" },
  { id: "skills", title: "Skills", img: "img/lp/skills.svg", appId: "bear" },
  { id: "vendure", title: "Vendure Testing", img: "img/cases/vendure-testing.svg", appId: "safari", url: "karim://cases/vendure-testing" },
  { id: "mosdev", title: "MOSDEV", img: "img/cases/mosdev.svg", appId: "safari", url: "karim://cases/mosdev" },
  { id: "again", title: "Again Please", img: "img/cases/again-please.svg", appId: "safari", url: "karim://cases/again-please" },
  { id: "coffee", title: "Coffee Nation", img: "img/cases/coffee-nation.svg", appId: "safari", url: "karim://cases/coffee-nation" },
  { id: "playwright", title: "Playwright", img: "img/lp/playwright.svg", link: "https://playwright.dev" },
  { id: "typescript", title: "TypeScript", img: "img/lp/typescript.svg", link: "https://www.typescriptlang.org" },
  { id: "react", title: "React", img: "img/lp/react.svg", link: "https://react.dev" },
  { id: "jira", title: "Jira", img: "img/lp/jira.svg", link: "https://www.atlassian.com/software/jira" }
];

export default launchpadApps;
