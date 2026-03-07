"use client";

import { useGSAP } from "@/hooks/useGSAP";

const galleryImages = [
  { src: "/images/genm-heritage-1.jpg", label: "Heritage & Culture", caption: "Macedonian cultural celebration", tall: true },
  { src: "/images/genm-ohrid.jpg", label: "Ohrid, Macedonia", caption: "Lake Ohrid at sunset", tall: false },
  { src: "/images/genm-culture-2.jpg", label: "Community", caption: "Birthright participants, 2024", tall: false },
  { src: "/images/genm-youth-1.jpg", label: "Youth", caption: "Young Macedonian leaders", tall: true },
  { src: "/images/genm-heritage-2.jpg", label: "Heritage Sites", caption: "Exploring Macedonian history", tall: false },
  { src: "/images/genm-internship.jpg", label: "Internship", caption: "Professional experience in Macedonia", tall: false },
  { src: "/images/genm-landscape.jpg", label: "Macedonia", caption: "The landscapes of Macedonia", tall: true },
  { src: "/images/genm-culture-3.jpg", label: "Culture", caption: "Traditional Macedonian arts", tall: false },
  { src: "/images/genm-community-2.jpg", label: "Community", caption: "Diaspora connections", tall: false },
];

export default function Gallery() {
  const ref = useGSAP((gsap, ST) => {
    // Header fades up
    gsap.fromTo(
      "[data-g='header']",
      { y: 40, autoAlpha: 0 },
      {
        y: 0, autoAlpha: 1, duration: 0.9, ease: "expo.out",
        scrollTrigger: { trigger: "[data-g='header']", start: "top 88%" },
      }
    );

    // Gallery items stagger in with alternating vertical offsets
    gsap.fromTo(
      "[data-g='item']",
      { y: 50, autoAlpha: 0, scale: 0.96 },
      {
        y: 0, autoAlpha: 1, scale: 1, duration: 0.75, ease: "power3.out",
        stagger: { amount: 0.8, from: "start" },
        scrollTrigger: { trigger: "[data-g='grid']", start: "top 85%" },
      }
    );

    // Caption at bottom fades in
    gsap.fromTo(
      "[data-g='caption']",
      { autoAlpha: 0 },
      {
        autoAlpha: 1, duration: 0.6,
        scrollTrigger: { trigger: "[data-g='caption']", start: "top 92%" },
      }
    );
  });

  return (
    <section id="gallery" className="py-24 lg:py-32 border-t border-gray-200 bg-gray-50">
      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div data-g="header" className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="accent-line" />
            <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-600">
              Visual Story
            </span>
            <h2 className="font-editorial text-4xl md:text-5xl font-bold mt-4 leading-tight tracking-tight">
              Life in{" "}
              <span className="text-crimson-600">Generation M.</span>
            </h2>
          </div>
          <p className="text-gray-500 max-w-xs leading-relaxed text-sm">
            A glimpse into the experiences, places, and moments that define our
            community.
          </p>
        </div>

        {/* Masonry grid */}
        <div data-g="grid" className="columns-2 md:columns-3 gap-4">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              data-g="item"
              className="break-inside-avoid mb-4 group relative overflow-hidden img-frame cursor-pointer"
            >
              <div
                className={`w-full bg-gray-200 relative overflow-hidden ${
                  img.tall ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-[4/3]" : "aspect-square"
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300" />

                {/* Hover overlay with caption */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-400 flex items-end p-4">
                  <div className="transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="text-xs text-white/70 tracking-widest uppercase mb-1">{img.label}</div>
                    <div className="text-sm text-white font-medium">{img.caption}</div>
                  </div>
                </div>

                {/* Placeholder label, remove when real images added */}
                <div className="absolute inset-0 flex items-center justify-center group-hover:opacity-0 transition-opacity duration-300">
                  <div className="text-center text-gray-400 p-3">
                    <div className="text-[10px] tracking-widest uppercase mb-1">Image placeholder</div>
                    <div className="text-[10px] tracking-widest uppercase font-medium break-all">{img.src}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div data-g="caption" className="mt-10 text-center">
          <p className="text-xs text-gray-400 tracking-widest uppercase">
            Replace placeholder images with real photography from{" "}
            <span className="text-crimson-600 font-medium">/public/images/</span>
          </p>
        </div>
      </div>
    </section>
  );
}
