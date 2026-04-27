"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ProjectGallery({ images }) {
  const galleryRef = useRef(null);

  useEffect(() => {
    if (!galleryRef.current) return;

    const items = galleryRef.current.querySelectorAll("[data-image]");

    items.forEach((item) => {
      gsap.fromTo(
        item,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: item,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [images]);

  if (images.length === 0) {
    return (
      <div className="py-24 text-center">
        <p className="font-mono text-sm text-white/30 tracking-widest">
          C:\ARCHIVE\EMPTY -- 0 FILES FOUND
        </p>
      </div>
    );
  }

  return (
    <div ref={galleryRef} className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6">
      {images.map((image, i) => (
        <div
          key={image.id}
          data-image
          className="opacity-0"
        >
          <div className="relative aspect-[3/2] overflow-hidden bg-white/5">
            <Image
              src={image.url}
              alt={image.alt}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 50vw"
              priority={i < 2}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
