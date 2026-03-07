import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);

  // Global GSAP defaults: editorial feel
  gsap.defaults({
    ease: "power3.out",
    duration: 0.9,
  });
}

export { gsap, ScrollTrigger };
