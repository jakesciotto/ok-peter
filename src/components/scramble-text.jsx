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

  useEffect(() => {
    if (!ref.current) return;

    const el = ref.current;
    el.textContent = "";

    gsap.to(el, {
      duration: 2.5,
      delay,
      text: {
        value: text,
        delimiter: "",
        speed: 1.2,
      },
      ease: "none",
      onUpdate: function () {
        const progress = this.progress();
        const currentLength = Math.floor(progress * text.length);
        const scrambled = text
          .split("")
          .map((char, i) => {
            if (i < currentLength) return char;
            if (char === " ") return " ";
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("");
        el.textContent = scrambled;
      },
    });
  }, [text, delay]);

  return (
    <Tag ref={ref} className={className}>
      {text}
    </Tag>
  );
}
