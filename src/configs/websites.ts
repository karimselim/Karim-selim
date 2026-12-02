import type { WebsitesData } from "~/types";

const websites: WebsitesData = {
  favorites: {
    title: "Case studies",
    sites: [
      { id: "vendure-testing", title: "Vendure Testing", img: "img/cases/vendure-testing.svg", link: "karim://cases/vendure-testing", inner: true },
      { id: "mosdev", title: "MOSDEV", img: "img/cases/mosdev.svg", link: "karim://cases/mosdev", inner: true },
      { id: "again-please", title: "Again Please", img: "img/cases/again-please.svg", link: "karim://cases/again-please", inner: true },
      { id: "coffee-nation", title: "Coffee Nation", img: "img/cases/coffee-nation.svg", link: "karim://cases/coffee-nation", inner: true }
    ]
  },
  freq: {
    title: "Links",
    sites: [
      { id: "github", title: "GitHub", img: "img/sites/github-app.svg", link: "https://github.com/karimselim" },
      { id: "linkedin", title: "LinkedIn", img: "img/sites/linkedin-app.svg", link: "https://linkedin.com/in/karim-selim-qa" },
      { id: "vendure-repo", title: "Vendure Tests", img: "img/cases/vendure-testing.svg", link: "https://github.com/karimselim/Vendure-Testing" },
      { id: "coffee-live", title: "Coffee Nation", img: "img/cases/coffee-nation.svg", link: "https://cofee-nation.vercel.app/" }
    ]
  }
};

export default websites;
