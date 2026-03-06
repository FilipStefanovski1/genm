"use client";

import { useReveal } from "@/hooks/useReveal";

const benefits = [
  {
    number: "01",
    title: "Global Macedonian Network",
    description:
      "Connect with thousands of young Macedonians across 30+ countries — a lifelong professional and personal network rooted in shared identity.",
  },
  {
    number: "02",
    title: "Cultural Identity",
    description:
      "Rediscover and celebrate your Macedonian heritage, language, and traditions through immersive programs and cultural initiatives.",
  },
  {
    number: "03",
    title: "Leadership Development",
    description:
      "Access mentorship, workshops, and leadership programs that accelerate your personal and professional growth.",
  },
  {
    number: "04",
    title: "Professional Connections",
    description:
      "Build meaningful relationships with Macedonian professionals, academics, and changemakers working across industries worldwide.",
  },
  {
    number: "05",
    title: "Contribute to Macedonia",
    description:
      "Be part of a movement actively shaping Macedonia's future — through internships, advocacy, and community investment.",
  },
];

export default function WhyJoin() {
  const ref = useReveal();

  return (
    <section
      id="join"
      className="py-24 lg:py-32 border-t border-gray-200"
    >
      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="reveal grid lg:grid-cols-2 gap-12 mb-20 items-end">
          <div>
            <span className="accent-line" />
            <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-600">
              Why Join Gen M?
            </span>
            <h2 className="font-editorial text-4xl md:text-5xl lg:text-6xl font-bold mt-4 leading-tight tracking-tight">
              Built for those who
              <br />
              want to{" "}
              <span className="text-crimson-600">make a mark.</span>
            </h2>
          </div>
          <div>
            <p className="text-gray-500 leading-relaxed text-lg">
              Generation M isn&apos;t just a community — it&apos;s a platform
              for ambitious young Macedonians who want to lead, connect, and
              contribute to something larger than themselves.
            </p>
          </div>
        </div>

        {/* Benefits list */}
        <div className="reveal space-y-px bg-gray-200">
          {benefits.map((benefit, i) => (
            <div
              key={benefit.number}
              className="bg-white group hover:bg-gray-50 transition-colors duration-200 p-8 lg:p-10"
            >
              <div className="grid md:grid-cols-12 gap-6 items-start">
                {/* Number */}
                <div className="md:col-span-1">
                  <span className="font-mono text-xs text-gray-300 group-hover:text-crimson-400 transition-colors duration-200">
                    {benefit.number}
                  </span>
                </div>

                {/* Title */}
                <div className="md:col-span-4">
                  <h3 className="font-editorial text-2xl font-bold group-hover:text-crimson-600 transition-colors duration-200">
                    {benefit.title}
                  </h3>
                </div>

                {/* Description */}
                <div className="md:col-span-6">
                  <p className="text-gray-500 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>

                {/* Arrow */}
                <div className="md:col-span-1 flex justify-end">
                  <div className="w-8 h-8 border border-gray-200 group-hover:border-crimson-600 group-hover:bg-crimson-600 flex items-center justify-center transition-all duration-200">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      className="text-gray-400 group-hover:text-white transition-colors duration-200"
                    >
                      <path
                        d="M3 7H11M11 7L7 3M11 7L7 11"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom image strip */}
        <div className="reveal mt-16 grid grid-cols-3 gap-4">
          {[
            "/images/genm-culture-2.jpg",
            "/images/genm-heritage-1.jpg",
            "/images/genm-community-2.jpg",
          ].map((src, i) => (
            <div
              key={i}
              className="img-frame aspect-[4/3] bg-gray-100 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                <span className="text-[10px] text-gray-400 tracking-widest uppercase text-center p-2">
                  {src}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
