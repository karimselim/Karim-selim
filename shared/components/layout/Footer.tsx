import Link from "next/link";

const year = new Date().getFullYear();

export const Footer = () => (
  <footer className="w-full bg-[#f4f1ea] border-t border-neutral-300 text-neutral-900 font-serif relative overflow-hidden py-20 px-8 lg:px-16">
    <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-12 relative z-10">
      <div className="flex flex-col gap-6">
        <h2 className="text-6xl md:text-8xl font-bold italic tracking-tighter">KARIM</h2>
        <p className="text-neutral-500 font-sans text-xs tracking-[0.2em] uppercase max-w-xs leading-relaxed">
          Karim Selim, QA engineer in Cairo.
        </p>
      </div>
      <div className="flex flex-col gap-4 sm:items-end">
        {[
          { name: "Home", href: "/" },
          { name: "Work", href: "/works" },
          { name: "Contact", href: "/contact" },
        ].map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="font-sans text-neutral-500 hover:text-neutral-900 transition-colors uppercase tracking-widest text-xs w-fit"
          >
            {item.name}
          </Link>
        ))}
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-neutral-300 flex flex-col md:flex-row justify-between items-center gap-4 font-sans text-[10px] uppercase tracking-[0.3em] text-neutral-600">
      <p>&copy; {year} Karim Selim</p>
      <p>
        Based on{" "}
        <a
          href="https://github.com/8eyond-Infinite/gn-digital-artist"
          target="_blank"
          rel="noreferrer"
          className="hover:text-neutral-900 underline underline-offset-4"
        >
          gn-digital-artist
        </a>{" "}
        (MIT)
      </p>
    </div>
  </footer>
);
