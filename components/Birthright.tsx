"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Calendar, MapPin, Users, Clock } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useGSAP } from "@/hooks/useGSAP";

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
    value: "Participants stay with Macedonian host families or approved accommodations arranged by the program",
  },
];

export default function Birthright() {
  // Hero banner animations (ScrollTrigger on the dark banner itself)
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!bannerRef.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: bannerRef.current, start: "top 80%" },
        defaults: { ease: "expo.out" },
      });
      tl.fromTo("[data-br='eyebrow']", { x: -30, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.8 });
      tl.fromTo("[data-br='title']", { y: 55, autoAlpha: 0, skewY: 1.5 }, { y: 0, autoAlpha: 1, skewY: 0, duration: 1.1 }, "-=0.5");
      tl.fromTo("[data-br='sub']", { y: 25, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7 }, "-=0.7");
      tl.fromTo("[data-br='dates']", { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7 }, "-=0.5");
      tl.fromTo("[data-br='apply']", { y: 15, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6 }, "-=0.4");
    }, bannerRef);
    return () => ctx.revert();
  }, []);

  // About section animations
  const aboutRef = useGSAP((gsap, ST) => {
    gsap.fromTo("[data-ba='label']", { y: 20, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 0.7,
      scrollTrigger: { trigger: "[data-ba='label']", start: "top 88%" },
    });
    gsap.fromTo("[data-ba='text']", { y: 35, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 0.85, stagger: 0.1,
      scrollTrigger: { trigger: "[data-ba='text']", start: "top 85%" },
    });
    gsap.fromTo("[data-ba='mission']", { x: 50, autoAlpha: 0 }, {
      x: 0, autoAlpha: 1, duration: 1.0, ease: "expo.out",
      scrollTrigger: { trigger: "[data-ba='mission']", start: "top 85%" },
    });
    gsap.fromTo("[data-ba='mpoint']", { x: 20, autoAlpha: 0 }, {
      x: 0, autoAlpha: 1, duration: 0.5, stagger: 0.08,
      scrollTrigger: { trigger: "[data-ba='mission']", start: "top 80%" },
    });
  });

  // Details section animations
  const detailsRef = useGSAP((gsap, ST) => {
    gsap.fromTo("[data-bd='header']", { y: 35, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 0.9, ease: "expo.out",
      scrollTrigger: { trigger: "[data-bd='header']", start: "top 88%" },
    });
    gsap.fromTo("[data-bd='detail']", { y: 30, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 0.65, stagger: 0.1,
      scrollTrigger: { trigger: "[data-bd='grid']", start: "top 85%" },
    });
    gsap.fromTo("[data-bd='field']", { scale: 0.9, autoAlpha: 0 }, {
      scale: 1, autoAlpha: 1, duration: 0.4, stagger: 0.06, ease: "back.out(1.5)",
      scrollTrigger: { trigger: "[data-bd='fields']", start: "top 88%" },
    });
  });

  // Highlights + cost + CTA animations
  const closingRef = useGSAP((gsap, ST) => {
    gsap.fromTo("[data-bc='hl-label']", { y: 25, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 0.8,
      scrollTrigger: { trigger: "[data-bc='hl-label']", start: "top 88%" },
    });
    gsap.fromTo("[data-bc='hl-item']", { x: -20, autoAlpha: 0 }, {
      x: 0, autoAlpha: 1, duration: 0.5, stagger: 0.07,
      scrollTrigger: { trigger: "[data-bc='highlights']", start: "top 85%" },
    });
    gsap.fromTo("[data-bc='cost-label']", { y: 25, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 0.8,
      scrollTrigger: { trigger: "[data-bc='cost-label']", start: "top 88%" },
    });
    gsap.fromTo("[data-bc='cost-item']", { y: 20, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.08,
      scrollTrigger: { trigger: "[data-bc='costs']", start: "top 85%" },
    });
    gsap.fromTo("[data-bc='cta']", { y: 40, autoAlpha: 0, scale: 0.98 }, {
      y: 0, autoAlpha: 1, scale: 1, duration: 1.0, ease: "expo.out",
      scrollTrigger: { trigger: "[data-bc='cta']", start: "top 87%" },
    });
  });

  return (
    <section id="birthright" className="border-t border-gray-200">

      {/* Hero banner */}
      <div ref={bannerRef} className="bg-black text-white py-24 lg:py-36 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/70">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black opacity-90" />
          <div className="absolute inset-0 flex items-center justify-end">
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

        <div className="absolute left-0 top-0 bottom-0 w-1 bg-crimson-600" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <div data-br="eyebrow" className="flex items-center gap-3 mb-6">
              <span className="block w-8 h-px bg-crimson-600" />
              <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-400">
                Program
              </span>
            </div>

            <h2 data-br="title" className="font-editorial text-5xl md:text-6xl lg:text-7xl font-bold leading-none tracking-tight mb-4">
              Birthright
              <br />
              <span className="text-crimson-500">Macedonia</span>
            </h2>

            <p data-br="sub" className="text-xl text-gray-300 font-light mb-8 tracking-wide">
              2026 Summer Session
            </p>

            <div data-br="dates" className="border border-gray-700 inline-flex flex-col sm:flex-row gap-6 sm:gap-12 p-6 mb-10">
              <div>
                <div className="text-xs text-gray-500 tracking-widest uppercase mb-1">Program Dates</div>
                <div className="font-editorial text-xl font-bold text-white">
                  June 26 – July 17, 2026
                </div>
              </div>
              <div className="border-t sm:border-t-0 sm:border-l border-gray-700 sm:pl-12">
                <div className="text-xs text-gray-500 tracking-widest uppercase mb-1">Application Deadline</div>
                <div className="font-editorial text-xl font-bold text-crimson-400">
                  May 15, 2026
                </div>
              </div>
            </div>

            <button
              data-br="apply"
              onClick={() => window.open("https://unitedmacedonians.org", "_blank")}
              className="btn-primary group"
            >
              Apply Now
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>

      {/* About the program */}
      <div ref={aboutRef} className="py-20 lg:py-28 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">

          <div className="lg:col-span-7">
            <div data-ba="label" className="mb-8">
              <span className="accent-line" />
              <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-600">
                About the Program
              </span>
            </div>

            <div className="space-y-5 text-gray-600 leading-relaxed">
              <p data-ba="text" className="text-lg text-black font-editorial">
                Birthright Macedonia offers Macedonian youth from around the world
                the opportunity to reconnect with their heritage through an immersive
                three-week experience in their ancestral homeland.
              </p>
              <p data-ba="text">
                Participants live with local host families, engage in meaningful
                internship experiences, and build friendships with Macedonians
                from across the diaspora and within Macedonia.
              </p>
              <p data-ba="text">
                The program allows young Macedonians to rediscover their identity
                not simply as visitors, but as{" "}
                <span className="text-crimson-600 font-medium">
                  contributors to a living culture and community
                </span>
                .
              </p>
              <p data-ba="text">
                For over a decade, Birthright Macedonia has brought together
                young Macedonians from multiple continents,{" "}
                <span className="text-black font-semibold">
                  empowering identity, leadership, and lifelong connections
                </span>
                .
              </p>
            </div>
          </div>

          <div data-ba="mission" className="lg:col-span-5">
            <div className="bg-gray-50 border border-gray-200 p-8">
              <h3 className="font-editorial text-2xl font-bold mb-6">Mission</h3>
              <ul className="space-y-4">
                {missionPoints.map((point, i) => (
                  <li key={i} data-ba="mpoint" className="flex gap-3 text-sm text-gray-600 leading-relaxed">
                    <span className="text-crimson-600 font-bold mt-0.5 shrink-0">+</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Program details */}
      <div ref={detailsRef} className="bg-gray-50 py-20 lg:py-28 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div data-bd="header" className="mb-12">
            <span className="accent-line" />
            <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-600">
              Program Details
            </span>
            <h3 className="font-editorial text-3xl md:text-4xl font-bold mt-4">
              Everything you need to know.
            </h3>
          </div>

          <div data-bd="grid" className="grid md:grid-cols-2 gap-px bg-gray-200">
            {programDetails.map((detail) => (
              <div key={detail.label} data-bd="detail" className="bg-white p-8">
                <div className="flex items-start gap-4">
                  <div className="text-crimson-600 mt-1 shrink-0">{detail.icon}</div>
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

          <div data-bd="fields" className="mt-8 bg-white border border-gray-200 p-8">
            <div className="text-xs font-medium tracking-widest uppercase text-gray-400 mb-4">
              Internship Fields
            </div>
            <div className="flex flex-wrap gap-3">
              {internshipFields.map((field) => (
                <span
                  key={field}
                  data-bd="field"
                  className="border border-gray-300 text-xs tracking-widest uppercase px-4 py-2 text-gray-600 hover:border-crimson-600 hover:text-crimson-600 transition-colors duration-200"
                >
                  {field}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Highlights, cost, and CTA */}
      <div ref={closingRef} className="py-20 lg:py-28 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">

            {/* Experience highlights */}
            <div>
              <div data-bc="hl-label" className="mb-8">
                <span className="accent-line" />
                <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-600">
                  Experience Highlights
                </span>
                <h3 className="font-editorial text-3xl font-bold mt-4">
                  What you&apos;ll experience.
                </h3>
              </div>
              <div data-bc="highlights" className="grid grid-cols-1 gap-4">
                {highlights.map((item, i) => (
                  <div
                    key={i}
                    data-bc="hl-item"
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
              <div data-bc="cost-label" className="mb-8">
                <span className="accent-line" />
                <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-600">
                  Cost Information
                </span>
                <h3 className="font-editorial text-3xl font-bold mt-4">
                  Participant responsibilities.
                </h3>
              </div>
              <div data-bc="costs" className="space-y-4">
                {[
                  { item: "Application Fee", note: "$850 if paid before May 15, 2026", highlight: true },
                  { item: "Flights to Macedonia", note: "Round-trip from your departure city", highlight: false },
                  { item: "Travel Insurance", note: "Required for all participants", highlight: false },
                  { item: "Personal Expenses", note: "During free time throughout the program", highlight: false },
                ].map((cost) => (
                  <div
                    key={cost.item}
                    data-bc="cost-item"
                    className={`p-5 border ${cost.highlight ? "border-crimson-200 bg-red-50" : "border-gray-200"}`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className={`font-medium text-sm ${cost.highlight ? "text-crimson-600" : "text-black"}`}>
                          {cost.item}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">{cost.note}</div>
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
          <div data-bc="cta" className="mt-20 bg-black text-white p-10 lg:p-16 text-center relative overflow-hidden">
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
                  onClick={() => window.open("https://unitedmacedonians.org", "_blank")}
                  className="btn-primary group"
                >
                  Apply Now
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </button>
                <button className="btn-outline-white group">
                  Learn More
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
