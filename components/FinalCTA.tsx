"use client";

import { ArrowRight } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

export default function FinalCTA() {
  const ref = useReveal();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section
      id="cta"
      className="border-t border-gray-200 bg-black text-white relative overflow-hidden"
    >
      {/* Background design elements */}
      <div className="absolute inset-0">
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        {/* Red accent shape */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-crimson-600" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 border border-crimson-900/40 rounded-full" />
        <div className="absolute -bottom-20 -right-20 w-64 h-64 border border-crimson-900/40 rounded-full" />
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto px-6 lg:px-8 py-32 lg:py-40">
        <div className="max-w-4xl">
          <div className="reveal flex items-center gap-3 mb-8">
            <span className="block w-8 h-px bg-crimson-600" />
            <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-400">
              Generation M
            </span>
          </div>

          <h2 className="reveal font-editorial text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-none tracking-tight mb-8">
            Become Part of
            <br />
            <span className="text-crimson-500">Generation M.</span>
          </h2>

          <p className="reveal text-xl text-gray-400 leading-relaxed max-w-xl mb-12">
            Join a global community of young Macedonians building a shared
            future — rooted in heritage, driven by vision.
          </p>

          <div className="reveal flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => scrollTo("about")}
              className="btn-primary group"
            >
              Join the Movement
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
            <button
              onClick={() => scrollTo("birthright")}
              className="btn-outline-white group"
            >
              Apply for Birthright 2026
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </div>

          {/* Logos / affiliations */}
          <div className="reveal mt-20 pt-12 border-t border-gray-800 flex flex-col md:flex-row items-start md:items-center gap-6">
            <span className="text-xs text-gray-600 tracking-widest uppercase shrink-0">
              A program of
            </span>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-crimson-600 flex items-center justify-center">
                <span className="text-white text-[10px] font-bold">U</span>
              </div>
              <span className="text-sm font-medium text-gray-400 tracking-wide">
                United Macedonian Diaspora (UMD)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
