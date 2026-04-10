"use client";

import { useEffect } from "react";

const REVEAL_SELECTOR =
  "main h1, main h2, main h3, main h4, main p, main li, main a, main span, main label, main small";

export function ScrollReveal() {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR)
    ).filter((el) => !el.closest("[data-no-reveal='true']"));

    if (elements.length === 0) return;

    elements.forEach((el, idx) => {
      el.classList.add("scroll-reveal-word");
      el.style.setProperty("--reveal-delay", `${(idx % 8) * 55}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const target = entry.target as HTMLElement;
          target.classList.add("is-visible");
          observer.unobserve(target);
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
