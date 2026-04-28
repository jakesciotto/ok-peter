"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { TextPlugin } from "gsap/TextPlugin";

gsap.registerPlugin(TextPlugin);

const CHARS = "/\\-=_NZAUSCADKRJPTH";

export function ScrambleText({
  text,
  className = "",
  as: Tag = "span",
  delay = 0,
}) {
  const ref = useRef(null);
  const frameCount = useRef(0);

  useEffect(() => {
    if (!ref.current) return;

    const el = ref.current;
    frameCount.current = 0;

    const chars = text.split("");
    const nodes = chars.map((char, i) => {
      if (char === " ") {
        return document.createTextNode(" ");
      }
      const span = document.createElement("span");
      span.style.color = "#39ff14";
      span.textContent = CHARS[i % CHARS.length];
      return span;
    });

    while (el.firstChild) el.removeChild(el.firstChild);
    nodes.forEach((node) => el.appendChild(node));

    const tween = { progress: 0 };
    gsap.to(tween, {
      progress: 1,
      duration: 3,
      delay,
      ease: "power1.inOut",
      onUpdate: () => {
        frameCount.current++;
        const currentLength = Math.floor(tween.progress * chars.length);
        chars.forEach((char, i) => {
          const node = nodes[i];
          if (char === " ") return;
          if (i < currentLength) {
            if (node.style.color !== "") node.style.color = "";
            node.textContent = char;
          } else {
            const cycle = (frameCount.current + i * 3) % CHARS.length;
            if (node.style.color !== "#39ff14") node.style.color = "#39ff14";
            node.textContent = CHARS[cycle];
          }
        });
      },
    });

    return () => gsap.killTweensOf(tween);
  }, [text, delay]);

  return (
    <Tag ref={ref} className={className}>
      {text}
    </Tag>
  );
}
