import type { WebsitesData } from "~/types";

const websites: WebsitesData = {
  favorites: {
    title: "Case studies",
    sites: [
      { id: "vendure-testing", title: "Vendure Testing", link: "karim://cases/vendure-testing", inner: true },
      { id: "mosdev", title: "MOSDEV", link: "karim://cases/mosdev", inner: true },
      { id: "again-please", title: "Again Please", link: "karim://cases/again-please", inner: true },
      { id: "coffee-nation", title: "Coffee Nation", link: "karim://cases/coffee-nation", inner: true }
    ]
  },
  freq: {
    title: "Links",
    sites: [
      { id: "github", title: "GitHub", img: "img/sites/github.svg", link: "https://github.com/karimselim" },
      { id: "linkedin", title: "LinkedIn", img: "img/sites/linkedin.svg", link: "https://linkedin.com/in/karim-selim-qa" },
      { id: "vendure-repo", title: "Vendure Tests", link: "https://github.com/karimselim/Vendure-Testing" },
      { id: "coffee-live", title: "Coffee Nation", link: "https://cofee-nation.vercel.app/" }
    ]
  }
};

export default websites;
