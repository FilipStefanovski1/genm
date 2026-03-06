"use client";

import { useReveal } from "@/hooks/useReveal";

const pillars = [
  {
    number: "01",
    title: "Leadership",
    description:
      "Develop the next generation of Macedonian leaders through mentorship, collaboration, and skill-building programs designed for ambitious youth.",
    icon: "◆",
  },
  {
    number: "02",
    title: "Community",
    description:
      "Build a strong global network of young Macedonians connected by shared heritage, values, and a collective vision for the future.",
    icon: "◈",
  },
  {
    number: "03",
    title: "Heritage",
    description:
      "Preserve and celebrate Macedonian identity, culture, language, and history — keeping traditions alive across the diaspora.",
    icon: "◉",
  },
  {
    number: "04",
    title: "Global Impact",
    description:
      "Encourage diaspora youth to actively contribute to Macedonia's development, prosperity, and international presence.",
    icon: "◎",
  },
];

export default function WhatWeDo() {
  const ref = useReveal();

  return (
    <section id="what-we-do" className="py-24 lg:py-32 bg-gray-50 border-t border-gray-200">
      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="reveal grid lg:grid-cols-2 gap-8 mb-16 items-end">
          <div>
            <span className="accent-line" />
            <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-600">
              What We Do
            </span>
            <h2 className="font-editorial text-4xl md:text-5xl font-bold mt-4 leading-tight tracking-tight">
              Four pillars of a{" "}
              <span className="text-crimson-600">stronger</span>
              <br />
              Macedonian future.
            </h2>
          </div>
          <p className="text-gray-500 leading-relaxed lg:pb-2">
            Everything we build at Generation M is anchored in these four
            commitments — principles that guide every program, initiative, and
            connection we foster.
          </p>
        </div>

        {/* Pillar cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200">
          {pillars.map((pillar, i) => (
            <div
              key={pillar.title}
              className={`reveal bg-white p-8 lg:p-10 group hover:bg-crimson-600 transition-colors duration-400 cursor-default`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Number */}
              <div className="text-xs font-mono text-gray-300 group-hover:text-crimson-200 mb-6 tracking-widest">
                {pillar.number}
              </div>

              {/* Icon */}
              <div className="text-3xl text-crimson-600 group-hover:text-white mb-6 transition-colors duration-300">
                {pillar.icon}
              </div>

              {/* Title */}
              <h3 className="font-editorial text-2xl font-bold mb-4 group-hover:text-white transition-colors duration-300">
                {pillar.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-500 leading-relaxed group-hover:text-crimson-100 transition-colors duration-300">
                {pillar.description}
              </p>

              {/* Bottom accent line */}
              <div className="mt-8 w-8 h-px bg-crimson-600 group-hover:bg-white group-hover:w-full transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
