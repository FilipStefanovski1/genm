"use client";

import { useReveal } from "@/hooks/useReveal";

const galleryImages = [
  {
    src: "/images/genm-heritage-1.jpg",
    label: "Heritage & Culture",
    caption: "Macedonian cultural celebration",
    tall: true,
  },
  {
    src: "/images/genm-ohrid.jpg",
    label: "Ohrid, Macedonia",
    caption: "Lake Ohrid at sunset",
    tall: false,
  },
  {
    src: "/images/genm-culture-2.jpg",
    label: "Community",
    caption: "Birthright participants, 2024",
    tall: false,
  },
  {
    src: "/images/genm-youth-1.jpg",
    label: "Youth",
    caption: "Young Macedonian leaders",
    tall: true,
  },
  {
    src: "/images/genm-heritage-2.jpg",
    label: "Heritage Sites",
    caption: "Exploring Macedonian history",
    tall: false,
  },
  {
    src: "/images/genm-internship.jpg",
    label: "Internship",
    caption: "Professional experience in Macedonia",
    tall: false,
  },
  {
    src: "/images/genm-landscape.jpg",
    label: "Macedonia",
    caption: "The landscapes of Macedonia",
    tall: true,
  },
  {
    src: "/images/genm-culture-3.jpg",
    label: "Culture",
    caption: "Traditional Macedonian arts",
    tall: false,
  },
  {
    src: "/images/genm-community-2.jpg",
    label: "Community",
    caption: "Diaspora connections",
    tall: false,
  },
];

export default function Gallery() {
  const ref = useReveal();

  return (
    <section
      id="gallery"
      className="py-24 lg:py-32 border-t border-gray-200 bg-gray-50"
    >
      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="reveal mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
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
        <div className="reveal columns-2 md:columns-3 gap-4 space-y-0">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className="break-inside-avoid mb-4 group relative overflow-hidden img-frame cursor-pointer"
            >
              {/* Placeholder image */}
              <div
                className={`w-full bg-gray-200 relative overflow-hidden ${
                  img.tall
                    ? "aspect-[3/4]"
                    : i % 3 === 1
                    ? "aspect-[4/3]"
                    : "aspect-square"
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300" />

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-end p-4">
                  <div className="transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="text-xs text-white/70 tracking-widest uppercase mb-1">
                      {img.label}
                    </div>
                    <div className="text-sm text-white font-medium">
                      {img.caption}
                    </div>
                  </div>
                </div>

                {/* File path label (visible without hover — remove when real images added) */}
                <div className="absolute inset-0 flex items-center justify-center group-hover:opacity-0 transition-opacity duration-300">
                  <div className="text-center text-gray-400 p-3">
                    <div className="text-[10px] tracking-widest uppercase mb-1">
                      Image placeholder
                    </div>
                    <div className="text-[10px] tracking-widest uppercase font-medium break-all">
                      {img.src}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom caption */}
        <div className="reveal mt-10 text-center">
          <p className="text-xs text-gray-400 tracking-widest uppercase">
            Replace placeholder images with real photography from{" "}
            <span className="text-crimson-600 font-medium">
              /public/images/
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
