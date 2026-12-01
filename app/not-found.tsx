import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative z-10 flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
      <p className="font-cinzel text-7xl md:text-9xl text-neutral-900">404</p>
      <p className="mt-4 font-serif italic text-neutral-600">This page failed its own test.</p>
      <Link href="/" className="mt-10 border border-neutral-300 px-8 py-3 font-sans text-xs tracking-[0.3em] uppercase text-neutral-800 hover:border-[#b91c1c] hover:text-neutral-900 transition-colors">
        Back home
      </Link>
    </div>
  );
}
