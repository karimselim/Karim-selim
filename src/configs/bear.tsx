import type { BearData } from "~/types";

const bear: BearData[] = [
  {
    id: "profile",
    title: "Profile",
    icon: "i-fa-solid:paw",
    md: [
      { id: "about-me", title: "About Me", file: "markdown/about-me.md", icon: "i-la:user", excerpt: "QA engineer in Cairo. Manual testing and Playwright automation..." },
      { id: "experience", title: "Experience", file: "markdown/experience.md", icon: "i-ri:briefcase-line", excerpt: "QA Automation Engineer at 99Bridges, Frontend Developer at Koalasoft..." },
      { id: "skills", title: "Skills", file: "markdown/skills.md", icon: "i-ri:stack-line", excerpt: "Playwright, TypeScript, API testing, Jira, React..." },
      { id: "contact", title: "Contact", file: "markdown/contact.md", icon: "i-ri:mail-line", excerpt: "Email, LinkedIn and GitHub..." }
    ]
  },
  {
    id: "project",
    title: "Case studies",
    icon: "i-octicon:repo",
    md: [
      { id: "vendure-testing", title: "Vendure Testing", file: "markdown/vendure-testing.md", icon: "i-ri:test-tube-line", excerpt: "UI and API test suite for an e-commerce storefront, run in CI...", link: "https://github.com/karimselim/Vendure-Testing" },
      { id: "mosdev", title: "MOSDEV Admin Dashboard", file: "markdown/mosdev.md", icon: "i-ri:dashboard-line", excerpt: "Quality for the admin dashboard of a company in the UAE..." },
      { id: "again-please", title: "Again Please", file: "markdown/again-please.md", icon: "i-ri:recycle-line", excerpt: "Quality for a consumer site where people scan cups and get rewarded..." },
      { id: "coffee-nation", title: "Coffee Nation", file: "markdown/coffee-nation.md", icon: "i-ri:cup-line", excerpt: "A coffee shop web app with Playwright tests in CI...", link: "https://cofee-nation.vercel.app/" }
    ]
  }
];

export default bear;
