"use client";

import { useEffect, useRef, useState } from "react";

const LOTTIE_URL =
  "https://uploads-ssl.webflow.com/6716e4894ae53ea4ee498c66/6716e4894ae53ea4ee498ca3_OK%20Peter%20Intro.json";

export function LottieIntro() {
  const containerRef = useRef(null);
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);
  const dismissed = useRef(false);

  useEffect(() => {
    const played = sessionStorage.getItem("ok_peter_intro_played");
    if (played) {
      setVisible(false);
      return;
    }

    const dismiss = () => {
      if (dismissed.current) return;
      dismissed.current = true;
      setFadeOut(true);
      sessionStorage.setItem("ok_peter_intro_played", "1");
      setTimeout(() => setVisible(false), 1000);
    };

    const timeout = setTimeout(dismiss, 9000);

    let anim;
    import("lottie-web")
      .then((lottie) => {
        if (dismissed.current || !containerRef.current) return;
        anim = lottie.default.loadAnimation({
          container: containerRef.current,
          renderer: "svg",
          loop: false,
          autoplay: true,
          path: LOTTIE_URL,
        });
        anim.addEventListener("complete", dismiss);
        anim.addEventListener("data_failed", dismiss);
        anim.addEventListener("error", dismiss);
      })
      .catch(() => {
        dismiss();
      });

    return () => {
      if (anim) anim.destroy();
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
