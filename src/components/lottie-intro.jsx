"use client";

import { useEffect, useRef, useState } from "react";
import lottie from "lottie-web";

const LOTTIE_URL =
  "https://uploads-ssl.webflow.com/6716e4894ae53ea4ee498c66/6716e4894ae53ea4ee498ca3_OK%20Peter%20Intro.json";

export function LottieIntro() {
  const containerRef = useRef(null);
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const played = sessionStorage.getItem("ok_peter_intro_played");
    if (played) {
      setVisible(false);
      return;
    }

    if (!containerRef.current) return;

    const anim = lottie.loadAnimation({
      container: containerRef.current,
      renderer: "svg",
      loop: false,
      autoplay: true,
      path: LOTTIE_URL,
    });

    const dismiss = () => {
      setFadeOut(true);
      sessionStorage.setItem("ok_peter_intro_played", "1");
      setTimeout(() => setVisible(false), 1000);
    };

    anim.addEventListener("complete", dismiss);

    const timeout = setTimeout(dismiss, 9000);

    return () => {
      anim.destroy();
      clearTimeout(timeout);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-black flex items-center justify-center transition-opacity duration-1000 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
    >
      <div ref={containerRef} className="w-full h-full" />
    </div>
  );
}
