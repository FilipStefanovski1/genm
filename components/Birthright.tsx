"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Calendar, MapPin, Users, Clock, DollarSign, ChevronDown } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useGSAP } from "@/hooks/useGSAP";

const missionPoints = [
  "Strengthen ties between Macedonians in the diaspora and the people of Macedonia",
  "Offer youth the opportunity to experience everyday life in Macedonia",
  "Encourage diaspora Macedonians to contribute through volunteer internships",
  "Build lifelong friendships and global networks",
  "Promote Macedonian culture and identity worldwide",
];

const scheduleItems = [
  {
    day: "Day 1",
    title: "Arrive in Ohrid",
    desc: "Register at the hotel designated for overseas participants. Pick up your information packet. Use free time to recover from jet lag, browse the shops, stroll the bazaars, and discover the attractions Ohrid offers.",
  },
  {
    day: "Day 2",
    title: "Opening Session",
    desc: "Attend the opening session for Birthright Macedonia and meet your fellow participants and staff members. Depart and meet your Host Family.",
  },
  {
    day: "Day 3",
    title: "Internship Begins",
    desc: "Visit the site of your internship and meet your Macedonian co-workers. Become acclimated with your work environment and begin work in your chosen field.",
  },
  {
    day: "Days 4 – 20",
    title: "Immersion",
    desc: "Become immersed in your internship work. Learn new work procedures and share your knowledge and experiences. After hours, socialize with internship colleagues and other Birthright participants — building lasting friendships.",
  },
  {
    day: "Day 21",
    title: "Closing Ceremonies",
    desc: "Participate in the closing ceremonies of Birthright Macedonia. Say farewell to your fellow participants, Host Family, and staff members.",
  },
  {
    day: "Day 22",
    title: "Depart",
    desc: "Depart Ohrid and head for home — or remain in Macedonia to continue your experience.",
  },
];

const programDetails = [
  {
    icon: <Clock size={18} />,
    label: "Time Frame",
    value: "3 weeks in Macedonia (June 26 – July 17, 2026). Participants who wish to remain beyond the Summer Session may do so at their discretion.",
  },
  {
    icon: <MapPin size={18} />,
    label: "Location",
    value: "Summer Session 2026 takes place in Ohrid. Bitola is subject to availability if five or more students sign up.",
  },
  {
    icon: <Users size={18} />,
    label: "Age Requirement",
    value: "Participants must be 18 years or older on the first day of the Birthright Macedonia Summer Session.",
  },
  {
    icon: <Calendar size={18} />,
    label: "Accommodations",
    value: "Participants are housed with Macedonian Host Families who provide room and board. Alternatively, participants may stay with relatives in Skopje or Bitola as a private arrangement.",
  },
];

const internshipFields = [
  "Technology",
  "Media Production",
  "Law & Justice",
  "Environmental Advocacy",
  "Healthcare",
  "Finance",
  "Nonprofit Development",
  "Veterinary Medicine",
];

const freeTimeItems = [
  "Spend free time exploring the myriad opportunities Macedonia offers",
  "Participate in three heritage weekends discovering culture, history, and natural beauty",
  "Interact and socialize with fellow Birthright participants and internship colleagues",
  "Socialize with native Macedonian youth and local communities",
  "Visit family relatives living in Macedonia",
  "Enjoy the friendliness of the Macedonian people and the beauty of the country",
];

const costs = [
  {
    item: "Application Fee",
    note: "$850 if paid on or before May 15, 2026. Non-refundable upon acceptance.",
    highlight: true,
  },
  { item: "Round-trip flight to Macedonia", note: "From your departure city", highlight: false },
  { item: "Passport & visa expenses", note: "If applicable", highlight: false },
  { item: "Medical / accident / travel insurance", note: "Required for all participants", highlight: false },
  {
    item: "Meals & hotel — first and last day",
    note: "Accommodations are covered by Host Families for all other days",
    highlight: false,
  },
  { item: "Travel costs during free time", note: "Personal travel within Macedonia", highlight: false },
  { item: "Food during free time", note: "Some meals during free hours may need to be purchased", highlight: false },
  { item: "Personal & miscellaneous items", note: "At your discretion", highlight: false },
];

const faqItems = [
  {
    q: "What is Birthright Macedonia?",
    a: "Birthright Macedonia is a unique program administered by the United Macedonian Diaspora (UMD) together with its partners in Macedonia, the Macedonian Center for International Cooperation (MCIC). It enables Macedonian youth worldwide to participate in a three-week summer internship experience in Macedonia, combining work placements with cultural immersion and housing with local families.",
  },
  {
    q: "Where does Birthright Macedonia take place?",
    a: "Summer Session 2026 will take place in Ohrid, the pearl of the Balkans and the touristic epicenter of the Republic of Macedonia. Bitola is subject to availability if five or more students sign up for the program.",
  },
  {
    q: "How long is the Summer Session and when does it start?",
    a: "The session runs 21 days, from June 26 through July 17, 2026. The application deadline is May 15, 2026. Enrollment is limited and all applications are processed on a first-come basis.",
  },
  {
    q: "What ages are eligible to participate?",
    a: "Participants must be 18 years of age or older. You must be 18 on the first day of the Birthright Macedonia Summer Session.",
  },
  {
    q: "Do I have to be of Macedonian ancestry to attend?",
    a: "Anyone of Macedonian ancestry is eligible to attend.",
  },
  {
    q: "Do I need to speak Macedonian?",
    a: "No language requirement exists. However, you will be exposed to the language as well as Macedonia's rich cultural heritage throughout the program.",
  },
  {
    q: "Can I visit relatives and friends in Macedonia during the Summer Session?",
    a: "Yes — during free time in the evenings and on weekends. Visits are not permitted during internship work hours or other scheduled program activities.",
  },
  {
    q: "Can I live with my relatives in Macedonia during the Summer Session?",
    a: "The program encourages independent living with a Host Family for full cultural immersion. However, arrangements with relatives are permitted, provided they are within the city limits of Ohrid. Any such arrangement is strictly private and outside the purview of Birthright Macedonia.",
  },
  {
    q: "Do I have to attend all internship work and scheduled activities?",
    a: "Yes, attendance is mandatory. The only exceptions are illness or hospitalization. Participants are expected to honor their commitment to their internship and to the program.",
  },
  {
    q: "Where have previous participants completed their internships?",
    a: "Past participants have interned in a wide range of fields including environmental advocacy, law and justice, technology, finance, veterinary medicine, healthcare, media production, and nonprofit development, in Skopje and Bitola.",
  },
  {
    q: "Can I arrive early or stay longer than three weeks?",
    a: "Yes, absolutely. All associated costs for early arrival and later departure are your responsibility.",
  },
  {
    q: "Is there a limit to the number of times I can participate?",
    a: "Yes. Participation limits exist to ensure first-time applicants have priority access to the program.",
  },
  {
    q: "Can I volunteer to help with Birthright Macedonia after I return home?",
    a: "Absolutely. As a member of Birthright Macedonia's alumni network, your assistance in promoting the program would be very welcome.",
  },
  {
    q: "What if I get sick or injured during the Summer Session?",
    a: "Seek immediate medical care and alert your assigned contact person right away. All participants must provide proof of adequate medical/accident/travel insurance as a condition of acceptance into the program.",
  },
  {
    q: "Do I need spending money? How much should I bring?",
    a: "Yes. Bring sufficient funds to cover free-time activities, personal items, and meals beyond what is provided by your Host Family. Credit cards are widely accepted in Macedonia, and ATMs are available at the airport and in larger cities.",
  },
  {
    q: "Is there an application fee?",
    a: "There is an Application Fee of $850 if paid on or before May 15, 2026. The fee is non-refundable upon acceptance. If you are not accepted, you will receive a full refund.",
  },
  {
    q: "What are the most important dates to remember?",
    a: "May 15, 2026 is the application deadline — it is also the final date to submit the $850 application fee and proof of medical insurance. The Summer Session runs June 26 – July 17, 2026. Enrollment is limited and applications are processed on a first-come, first-served basis.",
  },
];

type HelpfulEntry =
  | { title: string; items: string[]; content?: never }
  | { title: string; content: string; items?: never };

const helpfulInfo: HelpfulEntry[] = [
  {
    title: "Clothing to Bring",
    items: [
      "Short-sleeved shirts or T-shirts",
      "Jeans / pants / sweats",
      "Shorts",
      "Sweater or jacket (rainproof is ideal)",
      "Bathing suit",
      "Sleepwear",
      "Underwear, socks, handkerchiefs",
      "Sneakers / comfortable shoes",
      "Wristwatch and alarm clock",
      "Shower footwear (flip-flops)",
    ],
  },
  {
    title: "Miscellaneous Items to Bring",
    items: [
      "Passport (see Passport section below)",
      "All medicines (including copies of prescriptions)",
      "Water bottle",
      "Prescription glasses / contact lenses and related supplies",
      "Cash / ATM card / credit card",
      "Adapter for electrical appliances",
      "Suitcase lock",
      "Books / reading material",
      "Camera, charger / batteries",
      "Journal / address book",
      "Mini flashlight or penlight",
      "Plastic bags for wet or dirty clothes",
      "Sunglasses",
      "Sunscreen",
      "Toiletries (deodorant, toothbrush, etc.)",
      "Umbrella (small)",
    ],
  },
  {
    title: "Useful Reminders",
    items: [
      "If you can't lift your suitcase yourself, you probably over-packed.",
      "Remember to leave space in your suitcase for gifts and souvenirs.",
      "You will be responsible for packing and moving your own bags during your stay in Macedonia.",
      "Don't panic if you forget something — you can always buy it in Macedonia.",
    ],
  },
  {
    title: "Passport & Entry Requirements",
    content:
      "You must have a valid passport to travel to Macedonia. Check with your closest Macedonian consulate or embassy to determine if you need a visa. If you do not already have a passport, begin obtaining one as soon as possible — your passport number is required on the application. You are required to register with the Macedonian police within 24 hours of your arrival in Macedonia.",
  },
  {
    title: "Currency & Money",
    content:
      "The currency in Macedonia is the Denar. You can bring money in several ways: bring cash and convert it to denars on arrival; or use credit/debit cards for purchases and to withdraw denars from ATM machines at the airport and in larger cities. Check with your bank to confirm ATM access abroad. We recommend bringing a backup card, as some ATM networks are more widely covered than others. If you lose your cards, contact your bank immediately.",
  },
];

export default function Birthright() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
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

  const aboutRef = useGSAP((gsap) => {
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

  const scheduleRef = useGSAP((gsap) => {
    gsap.fromTo("[data-bs='header']", { y: 35, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 0.9, ease: "expo.out",
      scrollTrigger: { trigger: "[data-bs='header']", start: "top 88%" },
    });
    gsap.fromTo("[data-bs='item']", { x: -30, autoAlpha: 0 }, {
      x: 0, autoAlpha: 1, duration: 0.6, stagger: 0.1,
      scrollTrigger: { trigger: "[data-bs='list']", start: "top 85%" },
    });
  });

  const detailsRef = useGSAP((gsap) => {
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

  const internshipRef = useGSAP((gsap) => {
    gsap.fromTo("[data-bi='header']", { y: 30, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 0.9, ease: "expo.out",
      scrollTrigger: { trigger: "[data-bi='header']", start: "top 88%" },
    });
    gsap.fromTo("[data-bi='text']", { y: 25, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.1,
      scrollTrigger: { trigger: "[data-bi='text']", start: "top 85%" },
    });
    gsap.fromTo("[data-bi='ft-item']", { x: -20, autoAlpha: 0 }, {
      x: 0, autoAlpha: 1, duration: 0.5, stagger: 0.07,
      scrollTrigger: { trigger: "[data-bi='freetime']", start: "top 85%" },
    });
  });

  const faqRef = useGSAP((gsap) => {
    gsap.fromTo("[data-bfaq='header']", { y: 30, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 0.9, ease: "expo.out",
      scrollTrigger: { trigger: "[data-bfaq='header']", start: "top 88%" },
    });
    gsap.fromTo("[data-bfaq='item']", { y: 20, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.05,
      scrollTrigger: { trigger: "[data-bfaq='list']", start: "top 85%" },
    });
  });

  const helpfulRef = useGSAP((gsap) => {
    gsap.fromTo("[data-bh='header']", { y: 30, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 0.9, ease: "expo.out",
      scrollTrigger: { trigger: "[data-bh='header']", start: "top 88%" },
    });
    gsap.fromTo("[data-bh='item']", { y: 20, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.08,
      scrollTrigger: { trigger: "[data-bh='list']", start: "top 85%" },
    });
  });

  const closingRef = useGSAP((gsap) => {
    gsap.fromTo("[data-bc='cost-label']", { y: 25, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 0.8,
      scrollTrigger: { trigger: "[data-bc='cost-label']", start: "top 88%" },
    });
    gsap.fromTo("[data-bc='cost-item']", { y: 20, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.07,
      scrollTrigger: { trigger: "[data-bc='costs']", start: "top 85%" },
    });
    gsap.fromTo("[data-bc='camp']", { y: 20, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 0.7,
      scrollTrigger: { trigger: "[data-bc='camp']", start: "top 90%" },
    });
    gsap.fromTo("[data-bc='cta']", { y: 40, autoAlpha: 0, scale: 0.98 }, {
      y: 0, autoAlpha: 1, scale: 1, duration: 1.0, ease: "expo.out",
      scrollTrigger: { trigger: "[data-bc='cta']", start: "top 87%" },
    });
  });

  return (
    <section id="birthright" className="border-t border-gray-200">

      {/* ── Hero banner ── */}
      <div ref={bannerRef} className="bg-black text-white py-24 lg:py-36 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/70">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black opacity-90" />
          <div className="absolute inset-0 flex items-center justify-end">
            <div className="w-1/2 h-full bg-gradient-to-l from-gray-800/40 to-transparent flex items-center justify-center">
              <div className="text-center text-gray-600 p-8">
                <div className="text-xs tracking-widest uppercase mb-2">Replace with</div>
                <div className="text-xs tracking-widest uppercase font-medium">/images/genm-ohrid.jpg</div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-crimson-600" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <div data-br="eyebrow" className="flex items-center gap-3 mb-6">
              <span className="block w-8 h-px bg-crimson-600" />
              <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-400">Program</span>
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
                <div className="font-editorial text-xl font-bold text-white">June 26 – July 17, 2026</div>
              </div>
              <div className="border-t sm:border-t-0 sm:border-l border-gray-700 sm:pl-12">
                <div className="text-xs text-gray-500 tracking-widest uppercase mb-1">Application Deadline</div>
                <div className="font-editorial text-xl font-bold text-crimson-400">May 15, 2026</div>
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

      {/* ── About the program ── */}
      <div ref={aboutRef} className="py-20 lg:py-28 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-7">
            <div data-ba="label" className="mb-8">
              <span className="accent-line" />
              <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-600">About the Program</span>
            </div>
            <div className="space-y-5 text-gray-600 leading-relaxed">
              <p data-ba="text" className="text-lg text-black font-editorial">
                Birthright Macedonia offers Macedonian youth from around the world the opportunity to reconnect
                with their heritage through an immersive three-week experience in their ancestral homeland.
              </p>
              <p data-ba="text">
                Participants live with local Host Families, engage in meaningful internship experiences, and build
                friendships with Macedonians from across the diaspora and within Macedonia itself.
              </p>
              <p data-ba="text">
                The program allows young Macedonians to rediscover their identity not simply as visitors, but as{" "}
                <span className="text-crimson-600 font-medium">contributors to a living culture and community</span>.
              </p>
              <p data-ba="text">
                For over a decade, Birthright Macedonia has brought together young Macedonians from multiple
                continents,{" "}
                <span className="text-black font-semibold">empowering identity, leadership, and lifelong connections</span>.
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

      {/* ── Day-by-Day Schedule ── */}
      <div ref={scheduleRef} className="bg-gray-50 py-20 lg:py-28 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div data-bs="header" className="mb-12">
            <span className="accent-line" />
            <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-600">Schedule</span>
            <h3 className="font-editorial text-3xl md:text-4xl font-bold mt-4">A typical Summer Session.</h3>
            <p className="text-gray-500 mt-3 text-sm max-w-xl">
              A Birthright Macedonia Summer Session consists of 3 full weeks in Macedonia (June 26 – July 17, 2026).
              Deadline for application is{" "}
              <span className="text-crimson-600 font-medium">May 15, 2026</span>.
            </p>
          </div>

          <div data-bs="list" className="relative">
            {/* Vertical line */}
            <div className="absolute left-[5.5rem] top-0 bottom-0 w-px bg-gray-200 hidden md:block" />

            <div className="space-y-0">
              {scheduleItems.map((item, i) => (
                <div
                  key={i}
                  data-bs="item"
                  className="grid md:grid-cols-[7rem_1fr] gap-4 md:gap-8 group"
                >
                  {/* Day label */}
                  <div className="md:text-right pt-6 md:pt-8 shrink-0">
                    <span className="text-xs font-bold tracking-widest uppercase text-crimson-600">
                      {item.day}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="relative pb-8 md:pb-10 pl-0 md:pl-8 border-b border-gray-100 last:border-b-0">
                    {/* Dot */}
                    <div className="hidden md:block absolute left-0 top-9 w-2.5 h-2.5 rounded-full bg-crimson-600 -translate-x-[calc(50%+0.5px)] ring-4 ring-gray-50" />
                    <div className="pt-6 md:pt-7">
                      <h4 className="font-semibold text-black mb-2">{item.title}</h4>
                      <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Program Details ── */}
      <div ref={detailsRef} className="py-20 lg:py-28 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div data-bd="header" className="mb-12">
            <span className="accent-line" />
            <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-600">Program Details</span>
            <h3 className="font-editorial text-3xl md:text-4xl font-bold mt-4">Everything you need to know.</h3>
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
        </div>
      </div>

      {/* ── Internships & Free Time ── */}
      <div ref={internshipRef} className="bg-gray-50 py-20 lg:py-28 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">

            {/* Internships */}
            <div>
              <div data-bi="header" className="mb-8">
                <span className="accent-line" />
                <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-600">Internships</span>
                <h3 className="font-editorial text-3xl font-bold mt-4">Real-world experience.</h3>
              </div>
              <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
                <p data-bi="text">
                  As a participant, you are assigned a pre-designated internship work program that complements
                  your academic, career goals, or general interests.
                </p>
                <p data-bi="text">
                  You will work alongside native Macedonians, becoming fully immersed in the work and
                  aspirations of the Macedonian people, gaining hands-on experience in your field.
                </p>
                <p data-bi="text">
                  At the conclusion, you will receive a{" "}
                  <span className="text-black font-medium">Certificate of Completion</span>. You may also
                  be eligible to earn undergraduate college credit, subject to your institution&apos;s requirements.
                </p>
              </div>

              <div data-bd="fields" className="mt-8 bg-white border border-gray-200 p-6">
                <div className="text-xs font-medium tracking-widest uppercase text-gray-400 mb-4">
                  Previous Internship Fields
                </div>
                <div className="flex flex-wrap gap-2">
                  {internshipFields.map((field) => (
                    <span
                      key={field}
                      data-bd="field"
                      className="border border-gray-300 text-xs tracking-widest uppercase px-3 py-2 text-gray-600 hover:border-crimson-600 hover:text-crimson-600 transition-colors duration-200"
                    >
                      {field}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Free Time */}
            <div>
              <div data-bi="header" className="mb-8">
                <span className="accent-line" />
                <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-600">Free Time</span>
                <h3 className="font-editorial text-3xl font-bold mt-4">Beyond the internship.</h3>
              </div>
              <p data-bi="text" className="text-sm text-gray-600 leading-relaxed mb-6">
                During non-work hours and weekends, participants have opportunities to meet, interact, and
                socialize with fellow participants, local Macedonian youth, and become fully immersed in all
                aspects of their assigned location.
              </p>
              <div data-bi="freetime" className="space-y-3">
                {freeTimeItems.map((item, i) => (
                  <div
                    key={i}
                    data-bi="ft-item"
                    className="flex gap-3 text-sm text-gray-600 leading-relaxed p-3 border border-gray-100 hover:border-crimson-200 hover:bg-red-50 transition-colors duration-200"
                  >
                    <span className="text-crimson-600 font-bold shrink-0 mt-0.5">+</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Costs & CTA ── */}
      <div ref={closingRef} className="py-20 lg:py-28 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          {/* Costs */}
          <div data-bc="cost-label" className="mb-10">
            <span className="accent-line" />
            <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-600">Costs & Accommodations</span>
            <h3 className="font-editorial text-3xl md:text-4xl font-bold mt-4">Participant responsibilities.</h3>
            <p className="text-gray-500 mt-3 text-sm max-w-xl">
              Host Families provide room and board for the duration of the program. The following costs
              are the responsibility of each overseas participant.
            </p>
          </div>

          <div data-bc="costs" className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200 mb-10">
            {costs.map((cost) => (
              <div
                key={cost.item}
                data-bc="cost-item"
                className={`p-6 flex flex-col gap-2 ${cost.highlight ? "bg-red-50" : "bg-white"}`}
              >
                <div className="flex items-start gap-2">
                  <DollarSign size={14} className={`mt-0.5 shrink-0 ${cost.highlight ? "text-crimson-600" : "text-gray-300"}`} />
                  <div>
                    <div className={`text-sm font-semibold leading-snug ${cost.highlight ? "text-crimson-600" : "text-black"}`}>
                      {cost.item}
                    </div>
                    <div className="text-xs text-gray-500 mt-1 leading-relaxed">{cost.note}</div>
                  </div>
                </div>
                {cost.highlight && (
                  <span className="self-start text-xs bg-crimson-600 text-white px-2 py-0.5 mt-1">
                    Deadline May 15
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Helpful Information accordions */}
          <div ref={helpfulRef} className="mb-16">
            <div data-bh="header" className="mb-8">
              <span className="accent-line" />
              <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-600">Helpful Information</span>
              <h3 className="font-editorial text-3xl font-bold mt-4">Prepare for your trip.</h3>
            </div>
            <div data-bh="list" className="divide-y divide-gray-200 border border-gray-200">
              {helpfulInfo.map((entry, i) => (
                <div key={i} data-bh="item">
                  <button
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-gray-50 transition-colors duration-200 group"
                  >
                    <span className="text-sm font-semibold tracking-wide text-black group-hover:text-crimson-600 transition-colors duration-200">
                      {entry.title}
                    </span>
                    <ChevronDown
                      size={16}
                      className={`text-gray-400 transition-transform duration-300 shrink-0 ml-4 ${openIndex === i ? "rotate-180 text-crimson-600" : ""}`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      openIndex === i ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="px-6 pb-6 bg-gray-50 border-t border-gray-100">
                      {"items" in entry && entry.items ? (
                        <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2 pt-4">
                          {entry.items.map((item, j) => (
                            <li key={j} className="flex gap-2 text-sm text-gray-600">
                              <span className="text-crimson-600 font-bold shrink-0 mt-0.5">+</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="pt-4 text-sm text-gray-600 leading-relaxed">{entry.content}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ accordions */}
          <div ref={faqRef} className="mb-16">
            <div data-bfaq="header" className="mb-8">
              <span className="accent-line" />
              <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-600">FAQ</span>
              <h3 className="font-editorial text-3xl font-bold mt-4">Frequently asked questions.</h3>
            </div>
            <div data-bfaq="list" className="divide-y divide-gray-200 border border-gray-200">
              {faqItems.map((faq, i) => (
                <div key={i} data-bfaq="item">
                  <button
                    onClick={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
                    className="w-full flex items-start justify-between px-6 py-5 text-left hover:bg-gray-50 transition-colors duration-200 group gap-4"
                  >
                    <span className="text-sm font-semibold tracking-wide text-black group-hover:text-crimson-600 transition-colors duration-200">
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={16}
                      className={`text-gray-400 transition-transform duration-300 shrink-0 mt-0.5 ${openFaqIndex === i ? "rotate-180 text-crimson-600" : ""}`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      openFaqIndex === i ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="px-6 pb-6 pt-1 bg-gray-50 border-t border-gray-100">
                      <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Camp counselor note */}
          <div data-bc="camp" className="mb-16 border border-gray-200 bg-gray-50 p-6 flex flex-col sm:flex-row gap-4 items-start">
            <div className="w-2 h-2 bg-crimson-600 rounded-full shrink-0 mt-2" />
            <p className="text-sm text-gray-600 leading-relaxed">
              <span className="font-semibold text-black">Interested in staying a week longer?</span>{" "}
              Be a camp counselor for the Summer Youth Orthodox Camp in Bitola. Contact Gordan Jordanov at{" "}
              <a
                href="mailto:gjordanov@umdiaspora.org"
                className="text-crimson-600 hover:underline font-medium"
              >
                gjordanov@umdiaspora.org
              </a>{" "}
              for more details.
            </p>
          </div>

          {/* CTA Banner */}
          <div data-bc="cta" className="bg-black text-white p-10 lg:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-black to-gray-900" />
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-crimson-600" />
            <div className="relative">
              <h3 className="font-editorial text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Join the Birthright Macedonia
                <br />
                <span className="text-crimson-500">2026 Summer Session.</span>
              </h3>
              <p className="text-gray-400 mb-10 text-lg">
                Apply by May 15, 2026 and experience your heritage.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => window.open("https://unitedmacedonians.org", "_blank")}
                  className="btn-primary group"
                >
                  Apply Now
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </button>
                <a
                  href="mailto:gjordanov@umdiaspora.org"
                  className="btn-outline-white group"
                >
                  Contact Us
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
