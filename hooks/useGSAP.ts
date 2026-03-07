"use client";

import { useEffect, useRef, type DependencyList } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type GSAPCallback = (
  g: typeof gsap,
  ST: typeof ScrollTrigger
) => void;

/**
 * useGSAP: scoped GSAP animation hook.
 * Attach the returned `ref` to any container element.
 * All GSAP queries inside `fn` are automatically scoped to that container.
 * Cleans up all animations and ScrollTriggers on unmount.
 */
export function useGSAP(fn: GSAPCallback, deps: DependencyList = []) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !ref.current) return;

    const ctx = gsap.context(() => {
      fn(gsap, ScrollTrigger);
    }, ref);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}
