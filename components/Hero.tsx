"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const items = heroRef.current?.querySelectorAll(".hero-animate");
    items?.forEach((item, i) => {
      setTimeout(() => {
        (item as HTMLElement).style.opacity = "1";
        (item as HTMLElement).style.transform = "translateY(0)";
      }, 100 + i * 150);
    });
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-center pt-20 overflow-hidden"
    >
      {/* Background texture / grid lines */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.04) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-0 items-center min-h-[85vh]">
          {/* Left content */}
          <div className="lg:col-span-7 py-12 lg:py-0">
            {/* Eyebrow */}
            <div
              className="hero-animate flex items-center gap-3 mb-8"
              style={{
                opacity: 0,
                transform: "translateY(20px)",
                transition: "opacity 0.6s ease, transform 0.6s ease",
              }}
            >
              <span className="block w-8 h-px bg-crimson-600" />
              <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-600">
                United Macedonian Diaspora
              </span>
            </div>

            {/* Main headline */}
            <h1
              className="hero-animate font-editorial text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-none tracking-tight mb-8"
              style={{
                opacity: 0,
                transform: "translateY(20px)",
                transition: "opacity 0.6s ease, transform 0.6s ease",
              }}
            >
              Building the
              <br />
              <span className="text-crimson-600">Next Generation</span>
              <br />
              of Macedonian
              <br />
              Leaders
            </h1>

            {/* Mission statement */}
            <p
              className="hero-animate text-lg md:text-xl text-gray-600 leading-relaxed max-w-xl mb-10"
              style={{
                opacity: 0,
                transform: "translateY(20px)",
                transition: "opacity 0.6s ease, transform 0.6s ease",
              }}
            >
              Gen M connects ambitious young Macedonians from across the globe —
              uniting heritage, vision, and leadership for a shared future.
            </p>

            {/* CTAs */}
            <div
              className="hero-animate flex flex-col sm:flex-row gap-4"
              style={{
                opacity: 0,
                transform: "translateY(20px)",
                transition: "opacity 0.6s ease, transform 0.6s ease",
              }}
            >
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

            {/* Stats row */}
            <div
              className="hero-animate mt-16 pt-8 border-t border-gray-200 grid grid-cols-3 gap-8"
              style={{
                opacity: 0,
                transform: "translateY(20px)",
                transition: "opacity 0.6s ease, transform 0.6s ease",
              }}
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
            <div
              className="hero-animate relative"
              style={{
                opacity: 0,
                transform: "translateY(20px)",
                transition: "opacity 0.6s ease, transform 0.6s ease",
              }}
            >
              {/* Main image */}
              <div className="img-frame relative w-full aspect-[4/5] bg-gray-100 overflow-hidden">
                {/* Placeholder image - replace with real image */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-200 via-gray-100 to-gray-300 flex items-center justify-center">
                  <div className="text-center text-gray-400">
                    <div className="text-xs tracking-widest uppercase mb-2">
                      Replace with
                    </div>
                    <div className="text-xs tracking-widest uppercase font-medium">
                      /images/genm-hero-main.jpg
                    </div>
                  </div>
                </div>
                {/* Red accent overlay at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-crimson-600" />
              </div>

              {/* Floating accent card */}
              <div className="absolute -bottom-6 -left-6 bg-white border border-gray-200 p-4 shadow-sm max-w-[180px]">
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

              {/* Accent border box */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border border-crimson-600 -z-10" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs tracking-widest uppercase text-gray-400">
          Scroll
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-gray-400 to-transparent" />
      </div>
    </section>
  );
}
