"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ProjectGallery({ images }) {
  const galleryRef = useRef(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [lightboxVisible, setLightboxVisible] = useState(false);

  useEffect(() => {
    if (!galleryRef.current) return;

    const items = galleryRef.current.querySelectorAll("[data-image]");
    const ctx = gsap.context(() => {
      items.forEach((item, i) => {
        gsap.set(item, { opacity: 0, y: 40 });
        gsap.to(item, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay: i * 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 92%",
            toggleActions: "play none none none",
          },
        });
      });
    }, galleryRef);

    return () => ctx.revert();
  }, [images]);

  const openLightbox = useCallback((i) => {
    setLightboxIndex(i);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setLightboxVisible(true));
    });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxVisible(false);
    setTimeout(() => setLightboxIndex(null), 500);
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKey = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") setLightboxIndex((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft") setLightboxIndex((i) => (i - 1 + images.length) % images.length);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIndex, images.length, closeLightbox]);

  const prev = useCallback(() => {
    setLightboxIndex((i) => (i - 1 + images.length) % images.length);
  }, [images.length]);

  const next = useCallback(() => {
    setLightboxIndex((i) => (i + 1) % images.length);
  }, [images.length]);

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
    <>
      <div ref={galleryRef} className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6">
        {images.map((image, i) => (
          <div key={image.id} data-image>
            <button
              onClick={() => openLightbox(i)}
              className="relative aspect-[3/2] overflow-hidden bg-white/5 w-full cursor-pointer group rounded-sm"
            >
              <Image
                src={image.url}
                alt={image.alt}
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-[var(--ease-smooth)] group-hover:scale-105 pointer-events-none"
                priority={i < 2}
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
              />
            </button>
          </div>
        ))}
      </div>

      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[9998] flex items-center justify-center"
          onClick={closeLightbox}
          style={{
            backgroundColor: lightboxVisible ? "rgba(0,0,0,0.95)" : "rgba(0,0,0,0)",
            transition: "background-color 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 text-white/30 hover:text-white font-mono text-2xl p-4"
            style={{
              opacity: lightboxVisible ? 1 : 0,
              transition: "opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.1s, color 0.3s",
            }}
          >
            &lt;
          </button>

          <img
            src={images[lightboxIndex].url}
            alt={images[lightboxIndex].alt}
            className="max-h-[90vh] max-w-[90vw] object-contain"
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
            onClick={(e) => e.stopPropagation()}
            style={{
              opacity: lightboxVisible ? 1 : 0,
              transform: lightboxVisible ? "scale(1)" : "scale(0.97)",
              transition: "opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          />

          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 text-white/30 hover:text-white font-mono text-2xl p-4"
            style={{
              opacity: lightboxVisible ? 1 : 0,
              transition: "opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.1s, color 0.3s",
            }}
          >
            &gt;
          </button>

          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white/30 hover:text-white font-mono text-xl p-4"
            style={{
              opacity: lightboxVisible ? 1 : 0,
              transition: "opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.1s, color 0.3s",
            }}
          >
            [X]
          </button>

          <div
            className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-xs text-white/30 tracking-widest"
            style={{
              opacity: lightboxVisible ? 1 : 0,
              transition: "opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.2s",
            }}
          >
            {lightboxIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  );
}
