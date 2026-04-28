"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function WorkGrid({ projects }) {
  const gridRef = useRef(null);

  useEffect(() => {
    if (!gridRef.current) return;

    const items = gridRef.current.querySelectorAll("[data-project]");
    const ctx = gsap.context(() => {
      items.forEach((item, i) => {
        gsap.set(item, { opacity: 0, y: 40 });
        gsap.to(item, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay: i * 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        });
      });
    }, gridRef);

    return () => ctx.revert();
  }, [projects]);

  return (
    <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
      {projects.map((project, i) => (
        <Link
          key={project.slug}
          href={project.href || `/work/${project.slug}`}
          data-project
          className="group block"
        >
          <div className="aspect-[4/3] relative overflow-hidden bg-white/5 mb-4 rounded-sm transition-shadow duration-700 ease-[var(--ease-smooth)] group-hover:shadow-[0_0_30px_rgba(255,255,255,0.06)]">
            {project.coverUrl ? (
              <Image
                src={project.coverUrl}
                alt={project.title}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-[var(--ease-smooth)] group-hover:scale-105 pointer-events-none"
                priority={i < 3}
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-mono text-xs text-white/20 tracking-widest">
                  NO_SIGNAL
                </span>
              </div>
            )}
          </div>
          <p className="font-mono text-xs sm:text-sm tracking-widest text-white/50 group-hover:text-white transition-colors duration-500 ease-[var(--ease-smooth)]">
            {project.title.toUpperCase().replace(/\s+/g, "_")}\
          </p>
        </Link>
      ))}
    </div>
  );
}
