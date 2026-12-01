"use client";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import { siteConfig } from "@/config/site-config";

const SOCIALS = [
  { href: siteConfig.links.github, label: "GitHub", Icon: FaGithub },
  { href: siteConfig.links.linkedin, label: "LinkedIn", Icon: FaLinkedin },
];

export const SocialSidebar = () => (
  <aside
    className="fixed left-5 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col items-center gap-6"
    aria-label="Social links"
  >
    {SOCIALS.map(({ href, label, Icon }) => (
      <a
        key={label}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="group relative flex items-center"
      >
        <span className="absolute left-9 text-[9px] tracking-[0.3em] font-sans uppercase text-neutral-500 whitespace-nowrap opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-out pointer-events-none">
          {label}
        </span>
        <span className="flex items-center justify-center w-8 h-8 rounded-full border border-neutral-800 group-hover:border-[#8a0303]/50 group-hover:bg-[#8a0303]/10 transition-all duration-300">
          <Icon
            size={16}
            className="text-neutral-500 group-hover:text-[#8a0303] transition-colors duration-300"
          />
        </span>
      </a>
    ))}
    <div className="w-px h-16 bg-neutral-800" />
  </aside>
);
