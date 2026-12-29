"use client";

import { useEffect, useState } from "react";

export function EasterEggs() {
  const [konamiActivated, setKonamiActivated] = useState(false);

  useEffect(() => {
    const konamiCode = [
      "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
      "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
      "b", "a"
    ];
    let konamiIndex = 0;

    const initOneko = () => {
      // Skip the animated cat entirely for reduced-motion users.
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (document.getElementById("oneko-script")) return;
      const script = document.createElement("script");
      script.id = "oneko-script";
      script.src = "/oneko.js";
      // Vendored sprite lives in /public — point oneko at it explicitly.
      script.dataset.cat = "/oneko.gif";
      document.body.appendChild(script);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
          setKonamiActivated(true);
          konamiIndex = 0;
          initOneko();
        }
      } else {
        konamiIndex = 0;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      {konamiActivated && (
        <div className="fixed bottom-4 right-4 z-50 border-[3px] border-ink bg-sun px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-widest shadow-[4px_4px_0_0_var(--color-ink)] rotate-2 animate-pulse motion-reduce:animate-none">
          Meow! 🐱
        </div>
      )}
    </>
  );
}
