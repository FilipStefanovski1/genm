"use client";

import { useEffect, useRef } from "react";

export function useReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );

    const el = ref.current;
    if (!el) return;

    const items = el.querySelectorAll(".reveal, .reveal-left, .reveal-right");
    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}
