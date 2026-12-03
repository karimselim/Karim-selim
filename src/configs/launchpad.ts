import type { LaunchpadData } from "~/types";

// Items that are not already in the dock.
const launchpadApps: LaunchpadData[] = [
  { id: "cv", title: "CV", img: "img/ios-phone/files.png", appId: "typora" },
  { id: "skills", title: "Skills", img: "img/ios-phone/skills.svg", appId: "bear", note: "skills" },
  { id: "vendure", title: "Vendure Testing", img: "img/cases/vendure-testing.svg", appId: "safari", url: "karim://cases/vendure-testing" },
  { id: "mosdev", title: "MOSDEV", img: "img/cases/mosdev.svg", appId: "safari", url: "karim://cases/mosdev" },
  { id: "again", title: "Again Please", img: "img/cases/again-please.svg", appId: "safari", url: "karim://cases/again-please" },
  { id: "coffee", title: "Coffee Nation", img: "img/cases/coffee-nation.svg", appId: "safari", url: "karim://cases/coffee-nation" }
];

export default launchpadApps;
