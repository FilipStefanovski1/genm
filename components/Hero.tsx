"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      // Eyebrow line slides in from the left
      tl.fromTo(
        "[data-h='eyebrow']",
        { x: -40, autoAlpha: 0 },
        { x: 0, autoAlpha: 1, duration: 0.9 }
      );

      // Headline rises up with slight scale
      tl.fromTo(
        "[data-h='headline']",
        { y: 70, autoAlpha: 0, skewY: 2 },
        { y: 0, autoAlpha: 1, skewY: 0, duration: 1.1 },
        "-=0.55"
      );

      // Subtext fades up
      tl.fromTo(
        "[data-h='sub']",
        { y: 35, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.85 },
        "-=0.65"
      );

      // Buttons fade up as a group
      tl.fromTo(
        "[data-h='buttons']",
        { y: 25, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.75 },
        "-=0.55"
      );

      // Stats counter row
      tl.fromTo(
        "[data-h='stats']",
        { y: 20, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.75 },
        "-=0.45"
      );

      // Right image composition slides in and scales up
      tl.fromTo(
        "[data-h='image']",
        { x: 50, autoAlpha: 0, scale: 0.97 },
        { x: 0, autoAlpha: 1, scale: 1, duration: 1.2, ease: "power3.out" },
        "-=1.0"
      );

      // Floating card pops in after image
      tl.fromTo(
        "[data-h='card']",
        { y: 20, autoAlpha: 0, scale: 0.95 },
        { y: 0, autoAlpha: 1, scale: 1, duration: 0.6, ease: "back.out(1.7)" },
        "-=0.4"
      );

      // Scroll indicator fades in last
      tl.fromTo(
        "[data-h='scroll']",
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.6 },
        "-=0.2"
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center pt-20 overflow-hidden"
    >
      {/* Background grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.04) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div ref={containerRef} className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-0 items-center min-h-[85vh]">

          {/* Left content */}
          <div className="lg:col-span-7 py-12 lg:py-0">

            {/* Eyebrow */}
            <div data-h="eyebrow" className="flex items-center gap-3 mb-8">
              <span className="block w-8 h-px bg-crimson-600" />
              <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-600">
                United Macedonian Diaspora
              </span>
            </div>

            {/* Headline */}
            <h1
              data-h="headline"
              className="font-editorial text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-none tracking-tight mb-8"
            >
              Building the
              <br />
              <span className="text-crimson-600">Next Generation</span>
              <br />
              of Macedonian
              <br />
              Leaders
            </h1>

            {/* Mission subtext */}
            <p
              data-h="sub"
              className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-xl mb-10"
            >
              Gen M connects ambitious young Macedonians from across the globe,
              uniting heritage, vision, and leadership for a shared future.
            </p>

            {/* CTAs */}
            <div data-h="buttons" className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollTo("join")}
                className="btn-primary group"
              >
                Join the Community
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
              <button
                onClick={() => scrollTo("programs")}
                className="btn-outline group"
              >
                Explore Programs
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
            </div>

            {/* Stats */}
            <div
              data-h="stats"
              className="mt-16 pt-8 border-t border-gray-200 grid grid-cols-3 gap-8"
            >
              {[
                { number: "10+", label: "Years of Programs" },
                { number: "30+", label: "Countries Represented" },
                { number: "500+", label: "Alumni Worldwide" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-editorial text-3xl font-bold text-crimson-600">
                    {stat.number}
                  </div>
                  <div className="text-xs text-gray-500 tracking-wide mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right image composition */}
          <div className="lg:col-span-5 relative">
            <div data-h="image" className="relative">

              {/* Main image */}
              <div className="img-frame relative w-full aspect-[4/5] bg-gray-100 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-200 via-gray-100 to-gray-300 flex items-center justify-center">
                  <div className="text-center text-gray-400">
                    <div className="text-xs tracking-widest uppercase mb-2">Replace with</div>
                    <div className="text-xs tracking-widest uppercase font-medium">
                      /images/genm-hero-main.jpg
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-crimson-600" />
              </div>

              {/* Accent border box */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border border-crimson-600 -z-10" />
            </div>

            {/* Floating accent card */}
            <div
              data-h="card"
              className="absolute -bottom-6 -left-6 bg-white border border-gray-200 p-4 shadow-sm max-w-[180px]"
            >
              <div className="text-xs text-crimson-600 font-medium tracking-widest uppercase mb-1">
                Summer 2026
              </div>
              <div className="font-editorial text-sm font-bold leading-tight">
                Birthright Macedonia
              </div>
              <div className="text-xs text-gray-500 mt-1">
                June 26 – July 17
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        data-h="scroll"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs tracking-widest uppercase text-gray-400">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-gray-400 to-transparent animate-bounce" />
      </div>
    </section>
  );
}
