"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Fades page sections in as they scroll into view. Only sections that start
 * below the fold are hidden first, so the top of the page never flickers,
 * and everything stays visible if JavaScript or motion is off.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("ew-revealed");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    // Wait a frame so the new page is in the DOM.
    const raf = requestAnimationFrame(() => {
      const fold = window.innerHeight * 0.92;
      document.querySelectorAll<HTMLElement>("main section, main [data-reveal]").forEach((el) => {
        if (el.dataset.revealDone) return;
        el.dataset.revealDone = "1";
        if (el.getBoundingClientRect().top < fold) return; // already on screen
        el.classList.add("ew-reveal");
        io.observe(el);
      });
    });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
