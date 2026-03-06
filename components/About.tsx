"use client";

import { useReveal } from "@/hooks/useReveal";

export default function About() {
  const ref = useReveal();

  return (
    <section id="about" className="py-24 lg:py-32 border-t border-gray-200">
      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="reveal mb-16">
          <span className="accent-line" />
          <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-600">
            Who Is Gen M?
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column — image */}
          <div className="lg:col-span-5 reveal-left">
            <div className="relative">
              {/* Stacked image composition */}
              <div className="img-frame w-full aspect-[3/4] bg-gray-100 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <div className="text-center text-gray-400 p-4">
                    <div className="text-xs tracking-widest uppercase mb-2">
                      Replace with
                    </div>
                    <div className="text-xs tracking-widest uppercase font-medium">
                      /images/genm-community.jpg
                    </div>
                  </div>
                </div>
                {/* Red corner accent */}
                <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-crimson-600" />
                <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-crimson-600" />
              </div>

              {/* Pull quote card */}
              <div className="absolute -bottom-8 -right-4 lg:-right-8 bg-crimson-600 text-white p-5 max-w-[220px] shadow-lg">
                <p className="font-editorial text-sm leading-relaxed italic">
                  &ldquo;United by heritage, driven by vision.&rdquo;
                </p>
                <div className="mt-3 text-xs tracking-widest uppercase opacity-70">
                  Generation M
                </div>
              </div>
            </div>
          </div>

          {/* Right column — editorial text */}
          <div className="lg:col-span-7 lg:pt-4">
            <div className="reveal mb-6">
              <h2 className="font-editorial text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
                A global community
                <br />
                rooted in{" "}
                <span className="text-crimson-600">Macedonian</span>
                <br />
                identity.
              </h2>
            </div>

            <div className="space-y-5 text-gray-600 leading-relaxed reveal">
              <p className="text-lg">
                <strong className="text-black font-semibold">
                  Gen M (Generation Macedonia)
                </strong>{" "}
                is a{" "}
                <span className="text-crimson-600 font-semibold">
                  youth initiative
                </span>{" "}
                created by the{" "}
                <span className="text-crimson-600 font-semibold">
                  United Macedonian Diaspora (UMD)
                </span>
                .
              </p>

              <p>
                We bring together{" "}
                <span className="text-black font-medium">
                  ambitious, driven, and passionate young Macedonians
                </span>{" "}
                from around the world, united by their cultural heritage, vision,
                and shared values.
              </p>

              <p>
                Our community includes{" "}
                <span className="text-crimson-600 font-medium">
                  students, young professionals, and future leaders
                </span>{" "}
                seeking to strengthen their identity, build connections, and grow
                their careers.
              </p>

              <p>
                Through programs such as{" "}
                <span className="text-black font-semibold">
                  Birthright Macedonia
                </span>
                , mentorship initiatives, and collaborative community projects,{" "}
                <span className="text-crimson-600 font-semibold">
                  Generation M empowers youth
                </span>{" "}
                to connect with their roots while building a global future.
              </p>

              <p>
                Gen M&rsquo;s goal is to{" "}
                <span className="text-black font-medium">
                  support the next generation of Macedonian leaders
                </span>{" "}
                by connecting talent with opportunity and encouraging youth
                engagement in both their local communities and Macedonia.
              </p>
            </div>

            {/* Tags row */}
            <div className="reveal mt-10 flex flex-wrap gap-3">
              {[
                "Diaspora Youth",
                "Leadership",
                "Cultural Heritage",
                "Global Network",
                "Macedonia",
              ].map((tag) => (
                <span
                  key={tag}
                  className="border border-gray-300 text-xs tracking-widest uppercase px-4 py-2 text-gray-600 hover:border-crimson-600 hover:text-crimson-600 transition-colors duration-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
