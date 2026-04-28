"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ContactFooter() {
  const footerRef = useRef(null);

  useEffect(() => {
    if (!footerRef.current) return;

    gsap.fromTo(
      footerRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 95%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <footer id="contact" className="border-t border-white/10 bg-black">
      <div ref={footerRef} className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16 opacity-0">
        <h2 className="font-display text-3xl sm:text-4xl font-800 tracking-wider mb-6 sm:mb-8">
          C:\CONTACT
        </h2>
        <div className="flex flex-col sm:flex-row gap-8 font-mono text-sm tracking-wider">
          <a
            href="https://instagram.com/ok_peter"
            target="_blank"
            rel="noopener noreferrer"
            className="hover-glow relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[1px] after:bg-white after:origin-left after:scale-x-0 after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.16,1,0.3,1)] hover:after:scale-x-100"
          >
            @OK_PETER
          </a>
        </div>
        <div className="mt-12 text-xs text-white/30 font-mono">
          OK_PETER / PHOTOGRAPHY &amp; DESIGN
        </div>
      </div>
    </footer>
  );
}
