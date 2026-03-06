"use client";

import { ArrowRight } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

const programs = [
  {
    id: "birthright",
    title: "Birthright Macedonia",
    subtitle: "Heritage Immersion",
    description:
      "A three-week summer immersion program in Macedonia — live with host families, intern in your field, and rediscover your roots alongside young Macedonians from around the world.",
    imagePath: "/images/genm-birthright.jpg",
    imageLabel: "Ohrid, Macedonia",
    featured: true,
    scrollTo: "birthright",
    tag: "Summer 2026",
  },
  {
    id: "mentorship",
    title: "Mentorship Network",
    subtitle: "Career & Growth",
    description:
      "Connect with experienced Macedonian professionals and leaders who guide the next generation through career development and personal growth.",
    imagePath: "/images/genm-mentorship.jpg",
    imageLabel: "Mentorship Program",
    featured: false,
    scrollTo: null,
    tag: "Ongoing",
  },
  {
    id: "leadership",
    title: "Leadership Development",
    subtitle: "Skills & Vision",
    description:
      "Workshops, conferences, and training sessions that equip young Macedonians with the tools to lead in their communities and professions.",
    imagePath: "/images/genm-leadership.jpg",
    imageLabel: "Leadership Program",
    featured: false,
    scrollTo: null,
    tag: "Year-Round",
  },
  {
    id: "community",
    title: "Community Initiatives",
    subtitle: "Local Impact",
    description:
      "Grassroots projects that unite the diaspora, strengthen local Macedonian communities, and celebrate shared culture and tradition.",
    imagePath: "/images/genm-community-init.jpg",
    imageLabel: "Community Events",
    featured: false,
    scrollTo: null,
    tag: "Global",
  },
  {
    id: "networking",
    title: "Global Networking",
    subtitle: "Connections",
    description:
      "Events, meetups, and a vibrant online community that keeps young Macedonians connected across continents and time zones.",
    imagePath: "/images/genm-networking.jpg",
    imageLabel: "Global Events",
    featured: false,
    scrollTo: null,
    tag: "Worldwide",
  },
];

export default function Programs() {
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
    <section id="programs" className="py-24 lg:py-32 border-t border-gray-200">
      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="reveal mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="accent-line" />
            <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-600">
              Programs
            </span>
            <h2 className="font-editorial text-4xl md:text-5xl font-bold mt-4 leading-tight tracking-tight">
              Programs that shape
              <br />
              <span className="text-crimson-600">Macedonian</span> futures.
            </h2>
          </div>
          <p className="text-gray-500 max-w-xs leading-relaxed text-sm">
            From heritage immersion to career mentorship, our programs are built
            to connect, inspire, and empower.
          </p>
        </div>

        {/* Featured program — large card */}
        <div className="reveal mb-6">
          <div
            className="group relative grid md:grid-cols-2 border border-gray-200 overflow-hidden hover:border-crimson-600 transition-colors duration-300 cursor-pointer"
            onClick={() => scrollTo("birthright")}
          >
            {/* Image side */}
            <div className="img-frame aspect-[16/9] md:aspect-auto bg-gray-100 relative overflow-hidden min-h-[300px]">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 flex items-end p-6">
                <span className="text-xs text-gray-500 tracking-widest uppercase">
                  {programs[0].imagePath}
                </span>
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            </div>

            {/* Content side */}
            <div className="p-8 lg:p-12 flex flex-col justify-between bg-white group-hover:bg-gray-50 transition-colors duration-300">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="bg-crimson-600 text-white text-xs font-medium tracking-widest uppercase px-3 py-1">
                    {programs[0].tag}
                  </span>
                  <span className="text-xs text-gray-400 tracking-widest uppercase">
                    Featured
                  </span>
                </div>
                <div className="text-xs text-gray-400 tracking-widest uppercase mb-3">
                  {programs[0].subtitle}
                </div>
                <h3 className="font-editorial text-3xl lg:text-4xl font-bold mb-4 group-hover:text-crimson-600 transition-colors duration-300">
                  {programs[0].title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {programs[0].description}
                </p>
              </div>
              <div className="mt-8 flex items-center gap-2 text-crimson-600 text-sm font-medium tracking-wide group-hover:gap-4 transition-all duration-300">
                <span>Explore Program</span>
                <ArrowRight size={16} />
              </div>
            </div>
          </div>
        </div>

        {/* Remaining programs — 4 cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.slice(1).map((program, i) => (
            <div
              key={program.id}
              className="reveal group border border-gray-200 overflow-hidden hover:border-crimson-600 transition-all duration-300 hover:-translate-y-1 hover:shadow-md cursor-pointer"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Image */}
              <div className="img-frame aspect-[4/3] bg-gray-100 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 flex items-end p-4">
                  <span className="text-xs text-gray-400 tracking-widest uppercase">
                    {program.imagePath}
                  </span>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="text-xs text-crimson-600 font-medium tracking-widest uppercase">
                  {program.tag}
                </span>
                <h3 className="font-editorial text-xl font-bold mt-2 mb-3 group-hover:text-crimson-600 transition-colors duration-300">
                  {program.title}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {program.description}
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs text-crimson-600 font-medium tracking-wide group-hover:gap-3 transition-all duration-300">
                  <span>Learn More</span>
                  <ArrowRight size={12} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
