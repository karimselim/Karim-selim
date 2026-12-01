import type { Metadata } from "next";
import { siteConfig } from "@/config/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Karim Selim about QA engineering roles.",
};

const rows = [
  { label: "Email", value: "kareemsleem7@gmail.com", href: siteConfig.links.email },
  { label: "LinkedIn", value: "linkedin.com/in/karim-selim-qa", href: siteConfig.links.linkedin },
  { label: "GitHub", value: "github.com/karimselim", href: siteConfig.links.github },
];

export default function ContactPage() {
  return (
    <div className="relative z-10 w-full selection:bg-red-900 pt-36 md:pt-48 pb-24 px-6 md:px-16 lg:px-24 max-w-5xl mx-auto min-h-[80vh]">
      <h1 className="font-cinzel text-5xl md:text-8xl uppercase text-neutral-900 leading-none">Contact</h1>
      <p className="mt-6 max-w-xl font-serif text-lg md:text-xl text-neutral-800 leading-relaxed">
        Hiring for QA? Write to me. Remote roles work best for now.
      </p>
      <ul className="mt-16 divide-y divide-neutral-300 border-y border-neutral-300">
        {rows.map((r) => (
          <li key={r.label}>
            <a
              href={r.href}
              target={r.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="group flex flex-col md:flex-row md:items-center md:justify-between gap-2 py-8 transition-colors"
            >
              <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#b91c1c]">{r.label}</span>
              <span className="font-cinzel text-xl md:text-3xl text-neutral-800 group-hover:text-neutral-900 break-all">{r.value}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
