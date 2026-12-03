import type { TerminalData } from "~/types";
import { projects, experience, skillGroups, profile } from "~/data/content";

const file = (id: string, title: string, content: string): TerminalData => ({ id, title, type: "file", content });

const terminal: TerminalData[] = [
  {
    id: "about",
    title: "about",
    type: "folder",
    children: [
      file("about-bio", "bio.txt", profile.summary),
      file("about-facts", "facts.txt", "300+ bugs reported / 390+ test cases / 68 tests passing in CI"),
      file("about-where", "where.txt", `${profile.title}, ${profile.location}`)
    ]
  },
  {
    id: "cases",
    title: "cases",
    type: "folder",
    children: projects.map((p) => file(`case-${p.slug}`, `${p.slug}.txt`, `${p.title}: ${p.summary}${p.stats.length ? " " + p.stats.map((s) => `${s.value} ${s.label}`).join("; ") + "." : ""}`))
  },
  {
    id: "experience",
    title: "experience",
    type: "folder",
    children: experience.map((e) => file(`exp-${e.company}`, `${e.company.toLowerCase()}.txt`, `${e.role}, ${e.company} (${e.dates}). ${e.points.join(" ")}`))
  },
  {
    id: "skills",
    title: "skills",
    type: "folder",
    children: skillGroups.map((g) => file(`skill-${g.title}`, `${g.title.toLowerCase().replace(/[^a-z]+/g, "-")}.txt`, g.items.join(", ")))
  },
  {
    id: "contact",
    title: "contact",
    type: "folder",
    children: [
      file("contact-email", "email.txt", profile.links.emailText),
      file("contact-github", "github.txt", "github.com/karimselim"),
      file("contact-linkedin", "linkedin.txt", "linkedin.com/in/karim-selim-qa")
    ]
  }
];

export default terminal;
