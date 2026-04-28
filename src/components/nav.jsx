"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] animate-slide-down ${
        scrolled
          ? "bg-black/95 backdrop-blur-md border-b border-white/10 py-2 sm:py-3"
          : "bg-transparent py-4 sm:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <Link
          href="/"
          className="font-display text-xl sm:text-2xl font-800 tracking-wider hover-glow"
        >
          C:\EXECUTE
        </Link>
        <div className="flex items-center gap-4 sm:gap-8 font-mono text-xs sm:text-sm tracking-widest uppercase">
          <Link
            href="/"
            className="hover-glow relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-white after:transition-all after:duration-500 after:ease-[cubic-bezier(0.16,1,0.3,1)] hover:after:w-full"
          >
            Home
          </Link>
          <Link
            href="/work"
            className="hover-glow relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-white after:transition-all after:duration-500 after:ease-[cubic-bezier(0.16,1,0.3,1)] hover:after:w-full"
          >
            Work
          </Link>
        </div>
      </div>
    </nav>
  );
}
