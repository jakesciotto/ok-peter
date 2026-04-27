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
    while (el.firstChild) el.removeChild(el.firstChild);
    frameCount.current = 0;

    gsap.to(el, {
      duration: 20,
      delay,
      text: {
        value: text,
        delimiter: "",
        speed: 0.4,
      },
      ease: "power1.inOut",
      onUpdate: function () {
        frameCount.current++;
        const progress = this.progress();
        const currentLength = Math.floor(progress * text.length);
        while (el.firstChild) el.removeChild(el.firstChild);
        text.split("").forEach((char, i) => {
          if (i < currentLength) {
            el.appendChild(document.createTextNode(char));
          } else if (char === " ") {
            el.appendChild(document.createTextNode(" "));
          } else {
            const cycle = (frameCount.current + i * 3) % CHARS.length;
            const span = document.createElement("span");
            span.style.color = "#39ff14";
            span.textContent = CHARS[cycle];
            el.appendChild(span);
          }
        });
      },
    });
  }, [text, delay]);

  return (
    <Tag ref={ref} className={className}>
      {text}
    </Tag>
  );
}
