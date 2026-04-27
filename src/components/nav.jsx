import Link from "next/link";

export function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="font-display text-2xl font-800 tracking-wider hover:opacity-70 transition-opacity"
        >
          C:\EXECUTE
        </Link>
        <div className="flex items-center gap-8 font-mono text-sm tracking-widest uppercase">
          <Link
            href="/"
            className="hover:opacity-70 transition-opacity"
          >
            Home
          </Link>
          <Link
            href="/work"
            className="hover:opacity-70 transition-opacity"
          >
            Work
          </Link>
          <Link
            href="#contact"
            className="hover:opacity-70 transition-opacity"
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
