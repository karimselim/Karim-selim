"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { IconMenu2, IconX } from "@tabler/icons-react";

const navLinks = [
  { name: "Work", href: "/works" },
  { name: "Contact", href: "/contact" },
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // The overlay covers the page, so the page underneath must not move and
  // Escape must close it. Lenis keeps scrolling the window otherwise.
  useEffect(() => {
    if (!isMenuOpen) return;

    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } })
      .__lenis;
    lenis?.stop();

    const html = document.documentElement;
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = html.style.overflow;
    // Lenis scrolls the window, so the root element has to be locked too.
    document.body.style.overflow = "hidden";
    html.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      lenis?.start();
      document.body.style.overflow = previousBodyOverflow;
      html.style.overflow = previousHtmlOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 px-8 lg:px-16 py-8 flex justify-between items-center mix-blend-difference text-white pointer-events-none">
        <Link
          href="/"
          className="font-serif text-2xl md:text-3xl font-bold italic tracking-widest pointer-events-auto"
          aria-label="Karim, home"
        >
          KARIM
        </Link>

        <nav className="hidden md:flex gap-8 font-sans text-xs tracking-[0.2em] uppercase pointer-events-auto">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-neutral-400 hover:text-white transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="md:hidden pointer-events-auto">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-white p-2"
            aria-label="Toggle Menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <IconX size={24} /> : <IconMenu2 size={24} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-black/95 flex flex-col items-center justify-center gap-12 md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex flex-col items-center gap-8">
              {[{ name: "Home", href: "/" }, ...navLinks].map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="font-cinzel text-4xl text-neutral-400 hover:text-white transition-colors uppercase tracking-[0.2em]"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-neutral-800 font-serif italic text-3xl opacity-30 pointer-events-none select-none whitespace-nowrap">
              Every click is a test
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
