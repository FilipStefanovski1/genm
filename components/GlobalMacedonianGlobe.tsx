"use client";

import dynamic from "next/dynamic";
import { useGSAP } from "@/hooks/useGSAP";

// GlobeCanvas owns its own useRef + Globe instance so the ref never crosses
// next/dynamic's LoadableComponent boundary (which doesn't forward refs).
const GlobeCanvas = dynamic(() => import("./GlobeCanvas"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] md:h-[540px] lg:h-[640px] flex items-center justify-center">
      <div className="w-5 h-5 border border-crimson-600 border-t-transparent rounded-full animate-spin" />
    </div>
  ),
});

export default function GlobalMacedonianGlobe() {
  // GSAP scroll-reveal for the header
  const sectionRef = useGSAP((g) => {
    g.fromTo(
      "[data-gm='header']",
      { y: 40, autoAlpha: 0 },
      {
        y: 0, autoAlpha: 1, duration: 0.9, ease: "expo.out",
        scrollTrigger: { trigger: "[data-gm='header']", start: "top 88%" },
      }
    );
    g.fromTo(
      "[data-gm='stat']",
      { y: 30, autoAlpha: 0 },
      {
        y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.1,
        scrollTrigger: { trigger: "[data-gm='stat']", start: "top 88%" },
      }
    );
  });

  return (
    <section
      id="network"
      className="border-t border-gray-200 bg-[#050508] text-white relative overflow-x-hidden"
    >
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right,rgba(255,255,255,.3) 1px,transparent 1px),linear-gradient(to bottom,rgba(255,255,255,.3) 1px,transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-px bg-crimson-600" />

      {/* ── Section header ── */}
      <div
        ref={sectionRef}
        className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-20 lg:pt-28 pb-6"
      >
        <div
          data-gm="header"
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="block w-8 h-px bg-crimson-600" />
              <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-400">
                Global Network
              </span>
            </div>
            <h2 className="font-editorial text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              Macedonians
              <br />
              <span className="text-crimson-500">Around the World.</span>
            </h2>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
            Our community spans every continent. Click a{" "}
            <span className="text-crimson-500 font-medium">red marker</span>{" "}
            to meet a member of the Gen M global network.
          </p>
        </div>

        {/* Stats */}
        <div className="flex gap-10">
          {[
            { num: "50+", label: "Countries" },
            { num: "500+", label: "Members" },
            { num: "6", label: "Continents" },
          ].map((s) => (
            <div key={s.label} data-gm="stat">
              <div className="font-editorial text-3xl font-bold">{s.num}</div>
              <div className="text-[10px] text-gray-600 tracking-[0.2em] uppercase mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Globe canvas (client-only) ── */}
      <GlobeCanvas />
    </section>
  );
}
