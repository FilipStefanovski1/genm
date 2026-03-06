"use client";

import { ArrowRight, Calendar, MapPin, Users, Clock } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

const missionPoints = [
  "Strengthen ties between Macedonians in the diaspora and the people of Macedonia",
  "Offer youth the opportunity to experience everyday life in Macedonia",
  "Encourage diaspora Macedonians to contribute through volunteer internships",
  "Build lifelong friendships and global networks",
  "Promote Macedonian culture and identity worldwide",
];

const highlights = [
  "Work in professional internships",
  "Discover Macedonian culture and history",
  "Explore heritage sites and cities",
  "Connect with local youth",
  "Participate in heritage weekends",
  "Build lifelong friendships",
];

const internshipFields = [
  "Technology",
  "Media",
  "Law",
  "Environmental Advocacy",
  "Healthcare",
  "Finance",
  "Nonprofit Development",
];

const programDetails = [
  {
    icon: <Clock size={18} />,
    label: "Time Frame",
    value: "3 weeks in Macedonia during the summer session",
  },
  {
    icon: <MapPin size={18} />,
    label: "Location",
    value: "The 2026 program will take place in Ohrid",
  },
  {
    icon: <Users size={18} />,
    label: "Age Requirement",
    value: "Participants must be 18 years or older",
  },
  {
    icon: <Calendar size={18} />,
    label: "Accommodations",
    value:
      "Participants stay with Macedonian host families or approved accommodations arranged by the program",
  },
];

export default function Birthright() {
  const ref = useReveal();
  const ref2 = useReveal();
  const ref3 = useReveal();

  return (
    <section id="birthright" className="border-t border-gray-200">
      {/* Hero banner */}
      <div className="bg-black text-white py-24 lg:py-36 relative overflow-hidden">
        {/* Background image placeholder */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/70">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black opacity-90" />
          <div className="absolute inset-0 flex items-center justify-end pr-0">
            <div className="w-1/2 h-full bg-gradient-to-l from-gray-800/40 to-transparent flex items-center justify-center">
              <div className="text-center text-gray-600 p-8">
                <div className="text-xs tracking-widest uppercase mb-2">Replace with</div>
                <div className="text-xs tracking-widest uppercase font-medium">
                  /images/genm-ohrid.jpg
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Red border left accent */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-crimson-600" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="block w-8 h-px bg-crimson-600" />
              <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-400">
                Program
              </span>
            </div>

            <h2 className="font-editorial text-5xl md:text-6xl lg:text-7xl font-bold leading-none tracking-tight mb-4">
              Birthright
              <br />
              <span className="text-crimson-500">Macedonia</span>
            </h2>

            <p className="text-xl text-gray-300 font-light mb-8 tracking-wide">
              2026 Summer Session
            </p>

            {/* Dates banner */}
            <div className="border border-gray-700 inline-flex flex-col sm:flex-row gap-6 sm:gap-12 p-6 mb-10">
              <div>
                <div className="text-xs text-gray-500 tracking-widest uppercase mb-1">
                  Program Dates
                </div>
                <div className="font-editorial text-xl font-bold text-white">
                  June 26 – July 17, 2026
                </div>
              </div>
              <div className="border-t sm:border-t-0 sm:border-l border-gray-700 sm:pl-12">
                <div className="text-xs text-gray-500 tracking-widest uppercase mb-1">
                  Application Deadline
                </div>
                <div className="font-editorial text-xl font-bold text-crimson-400">
                  May 15, 2026
                </div>
              </div>
            </div>

            <button
              onClick={() =>
                window.open("https://unitedmacedonians.org", "_blank")
              }
              className="btn-primary bg-crimson-600 hover:bg-crimson-700 group"
            >
              Apply Now
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </div>
        </div>
      </div>

      {/* About the program */}
      <div ref={ref} className="py-20 lg:py-28 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left */}
          <div className="lg:col-span-7">
            <div className="reveal mb-8">
              <span className="accent-line" />
              <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-600">
                About the Program
              </span>
            </div>

            <div className="space-y-5 text-gray-600 leading-relaxed reveal">
              <p className="text-lg text-black font-editorial">
                Birthright Macedonia offers Macedonian youth from around the
                world the opportunity to reconnect with their heritage through an
                immersive three-week experience in their ancestral homeland.
              </p>
              <p>
                Participants live with local host families, engage in meaningful
                internship experiences, and build friendships with Macedonians
                from across the diaspora and within Macedonia.
              </p>
              <p>
                The program allows young Macedonians to rediscover their identity
                not simply as visitors, but as{" "}
                <span className="text-crimson-600 font-medium">
                  contributors to a living culture and community
                </span>
                .
              </p>
              <p>
                For over a decade, Birthright Macedonia has brought together
                young Macedonians from multiple continents,{" "}
                <span className="text-black font-semibold">
                  empowering identity, leadership, and lifelong connections
                </span>
                .
              </p>
            </div>
          </div>

          {/* Right — mission */}
          <div className="lg:col-span-5 reveal-right">
            <div className="bg-gray-50 border border-gray-200 p-8">
              <h3 className="font-editorial text-2xl font-bold mb-6">
                Mission
              </h3>
              <ul className="space-y-4">
                {missionPoints.map((point, i) => (
                  <li key={i} className="flex gap-3 text-sm text-gray-600 leading-relaxed">
                    <span className="text-crimson-600 font-bold mt-0.5 shrink-0">
                      —
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Program details */}
      <div ref={ref2} className="bg-gray-50 py-20 lg:py-28 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="reveal mb-12">
            <span className="accent-line" />
            <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-600">
              Program Details
            </span>
            <h3 className="font-editorial text-3xl md:text-4xl font-bold mt-4">
              Everything you need to know.
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-px bg-gray-200 reveal">
            {programDetails.map((detail) => (
              <div key={detail.label} className="bg-white p-8">
                <div className="flex items-start gap-4">
                  <div className="text-crimson-600 mt-1 shrink-0">
                    {detail.icon}
                  </div>
                  <div>
                    <div className="text-xs font-medium tracking-widest uppercase text-gray-400 mb-2">
                      {detail.label}
                    </div>
                    <p className="text-gray-700 leading-relaxed">{detail.value}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Internships */}
          <div className="reveal mt-8 bg-white border border-gray-200 p-8">
            <div className="text-xs font-medium tracking-widest uppercase text-gray-400 mb-4">
              Internship Fields
            </div>
            <div className="flex flex-wrap gap-3">
              {internshipFields.map((field) => (
                <span
                  key={field}
                  className="border border-gray-300 text-xs tracking-widest uppercase px-4 py-2 text-gray-600 hover:border-crimson-600 hover:text-crimson-600 transition-colors duration-200"
                >
                  {field}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Experience highlights + cost */}
      <div ref={ref3} className="py-20 lg:py-28 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Highlights */}
            <div>
              <div className="reveal mb-8">
                <span className="accent-line" />
                <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-600">
                  Experience Highlights
                </span>
                <h3 className="font-editorial text-3xl font-bold mt-4">
                  What you&apos;ll experience.
                </h3>
              </div>
              <div className="reveal grid grid-cols-1 gap-4">
                {highlights.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 p-4 border border-gray-100 hover:border-crimson-200 hover:bg-red-50 transition-colors duration-200"
                  >
                    <span className="w-6 h-6 rounded-full bg-crimson-600 text-white text-xs flex items-center justify-center font-bold shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-sm text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Cost info */}
            <div>
              <div className="reveal mb-8">
                <span className="accent-line" />
                <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-600">
                  Cost Information
                </span>
                <h3 className="font-editorial text-3xl font-bold mt-4">
                  Participant responsibilities.
                </h3>
              </div>
              <div className="reveal space-y-4">
                {[
                  {
                    item: "Application Fee",
                    note: "$850 if paid before May 15, 2026",
                    highlight: true,
                  },
                  {
                    item: "Flights to Macedonia",
                    note: "Round-trip from your departure city",
                    highlight: false,
                  },
                  {
                    item: "Travel Insurance",
                    note: "Required for all participants",
                    highlight: false,
                  },
                  {
                    item: "Personal Expenses",
                    note: "During free time throughout the program",
                    highlight: false,
                  },
                ].map((cost) => (
                  <div
                    key={cost.item}
                    className={`p-5 border ${
                      cost.highlight
                        ? "border-crimson-200 bg-red-50"
                        : "border-gray-200"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className={`font-medium text-sm ${cost.highlight ? "text-crimson-600" : "text-black"}`}>
                          {cost.item}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          {cost.note}
                        </div>
                      </div>
                      {cost.highlight && (
                        <span className="text-xs bg-crimson-600 text-white px-2 py-1 shrink-0">
                          Early Deadline
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA Banner */}
          <div className="reveal mt-20 bg-black text-white p-10 lg:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-black to-gray-900" />
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-crimson-600" />
            <div className="relative">
              <h3 className="font-editorial text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Join the Birthright Macedonia
                <br />
                <span className="text-crimson-500">2026 Summer Session.</span>
              </h3>
              <p className="text-gray-400 mb-10 text-lg">
                Apply today and experience your heritage.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() =>
                    window.open("https://unitedmacedonians.org", "_blank")
                  }
                  className="btn-primary group"
                >
                  Apply Now
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>
                <button className="btn-outline-white group">
                  Learn More
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
