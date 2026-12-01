import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative z-10 flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
      <p className="font-cinzel text-7xl md:text-9xl text-neutral-100">404</p>
      <p className="mt-4 font-serif italic text-neutral-400">This page failed its own test.</p>
      <Link href="/" className="mt-10 border border-neutral-800 px-8 py-3 font-sans text-xs tracking-[0.3em] uppercase text-neutral-300 hover:border-[#8a0303] hover:text-white transition-colors">
        Back home
      </Link>
    </div>
  );
}
