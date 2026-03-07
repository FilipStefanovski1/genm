"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { ExternalLink, MapPin, X } from "lucide-react";
import { useGSAP } from "@/hooks/useGSAP";
import { macedonianNetwork, type MacedoniaPerson } from "@/data/macedonianNetwork";

// SSR-safe — Globe.gl requires WebGL/canvas (browser-only)
const Globe = dynamic(() => import("react-globe.gl"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-5 h-5 border border-crimson-600 border-t-transparent rounded-full animate-spin" />
    </div>
  ),
});

const COUNTRIES_URL =
  "https://raw.githubusercontent.com/vasturiano/globe.gl/master/example/coordinates/ne_110m_admin_0_countries.geojson";

export default function GlobalMacedonianGlobe() {
  const globeRef = useRef<any>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const [countries, setCountries] = useState<any[]>([]);
  const [selected, setSelected] = useState<MacedoniaPerson | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [canvasSize, setCanvasSize] = useState({ w: 800, h: 580 });
  const [ready, setReady] = useState(false);

  // GSAP scroll-reveal for the header
  const sectionRef = useGSAP((g) => {
    g.fromTo(
      "[data-gm='header']",
      { y: 40, autoAlpha: 0 },
      {
        y: 0, autoAlpha: 1, duration: 0.9, ease: "expo.out",
        scrollTrigger: { trigger: "[data-gm='header']", start: "top 88%" },
      }
    );
    g.fromTo(
      "[data-gm='stat']",
      { y: 30, autoAlpha: 0 },
      {
        y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.1,
        scrollTrigger: { trigger: "[data-gm='stat']", start: "top 88%" },
      }
    );
  });

  // Load country polygon GeoJSON
  useEffect(() => {
    fetch(COUNTRIES_URL)
      .then((r) => r.json())
      .then((d) => setCountries(d.features))
      .catch(() => {
        // Silently degrade — globe works without country outlines
      });
  }, []);

  // Responsive canvas sizing via ResizeObserver
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setCanvasSize({ w: el.offsetWidth, h: el.offsetHeight });
    });
    ro.observe(el);
    setCanvasSize({ w: el.offsetWidth, h: el.offsetHeight });
    return () => ro.disconnect();
  }, []);

  // Once globe is ready: set view + auto-rotate
  const onGlobeReady = useCallback(() => {
    const g = globeRef.current;
    if (!g) return;
    setReady(true);
    // Start centred on Macedonia/Europe
    g.pointOfView({ lat: 41.6, lng: 21.7, altitude: 2.4 }, 0);
    const c = g.controls();
    c.autoRotate = true;
    c.autoRotateSpeed = 0.35;
    c.enableZoom = false;
    c.minPolarAngle = Math.PI * 0.15;
    c.maxPolarAngle = Math.PI * 0.85;
  }, []);

  // Click a marker
  const handlePointClick = useCallback((point: object) => {
    const person = point as MacedoniaPerson;
    setSelected(person);
    const g = globeRef.current;
    if (!g) return;
    g.controls().autoRotate = false;
    // Zoom to point; offset lng so card doesn't obscure it on desktop
    const lngOffset = typeof window !== "undefined" && window.innerWidth >= 640 ? -12 : 0;
    g.pointOfView(
      { lat: person.lat - 3, lng: person.lng + lngOffset, altitude: 1.7 },
      750
    );
  }, []);

  // Close card
  const handleClose = useCallback(() => {
    setSelected(null);
    if (globeRef.current) {
      globeRef.current.controls().autoRotate = true;
    }
  }, []);

  // Marker color
  const pointColor = useCallback(
    (d: object) => {
      const p = d as MacedoniaPerson;
      if (selected?.id === p.id) return "#ffffff";
      if (hovered === p.id) return "#FF3355";
      return "#C41E3A";
    },
    [selected, hovered]
  );

  // Marker radius
  const pointRadius = useCallback(
    (d: object) => {
      const p = d as MacedoniaPerson;
      if (selected?.id === p.id) return 0.72;
      if (hovered === p.id) return 0.56;
      return 0.42;
    },
    [selected, hovered]
  );

  const hoveredPerson = hovered
    ? macedonianNetwork.find((p) => p.id === hovered)
    : null;

  return (
    <section
      id="network"
      className="border-t border-gray-200 bg-[#050508] text-white relative overflow-hidden"
    >
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right,rgba(255,255,255,.3) 1px,transparent 1px),linear-gradient(to bottom,rgba(255,255,255,.3) 1px,transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-px bg-crimson-600" />

      {/* ── Section header ── */}
      <div
        ref={sectionRef}
        className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-20 lg:pt-28 pb-6"
      >
        <div
          data-gm="header"
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="block w-8 h-px bg-crimson-600" />
              <span className="text-xs font-medium tracking-[0.25em] uppercase text-crimson-400">
                Global Network
              </span>
            </div>
            <h2 className="font-editorial text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              Macedonians
              <br />
              <span className="text-crimson-500">Around the World.</span>
            </h2>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
            Our community spans every continent. Click a{" "}
            <span className="text-crimson-500 font-medium">red marker</span>{" "}
            to meet a member of the Gen M global network.
          </p>
        </div>

        {/* Stats */}
        <div className="flex gap-10">
          {[
            { num: "50+", label: "Countries" },
            { num: "500+", label: "Members" },
            { num: "6", label: "Continents" },
          ].map((s) => (
            <div key={s.label} data-gm="stat">
              <div className="font-editorial text-3xl font-bold">{s.num}</div>
              <div className="text-[10px] text-gray-600 tracking-[0.2em] uppercase mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Globe canvas ── */}
      <div
        ref={wrapperRef}
        className="relative w-full h-[400px] md:h-[540px] lg:h-[640px]"
      >
        <Globe
          ref={globeRef}
          width={canvasSize.w}
          height={canvasSize.h}
          backgroundColor="rgba(0,0,0,0)"
          // Dark Earth night texture — city lights from space
          globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
          atmosphereColor="#6B0000"
          atmosphereAltitude={0.14}
          // Country polygon outlines
          polygonsData={countries}
          polygonCapColor={() => "rgba(10,10,22,0.88)"}
          polygonSideColor={() => "rgba(40,40,70,0.12)"}
          polygonStrokeColor={() => "rgba(200,200,240,0.1)"}
          polygonAltitude={0.002}
          // People markers
          pointsData={macedonianNetwork}
          pointLat="lat"
          pointLng="lng"
          pointColor={pointColor}
          pointAltitude={0.016}
          pointRadius={pointRadius}
          pointsMerge={false}
          onPointClick={handlePointClick}
          onPointHover={(p: any) => setHovered(p?.id ?? null)}
          // Floating name label on hover
          labelsData={hoveredPerson ? [hoveredPerson] : []}
          labelLat="lat"
          labelLng="lng"
          labelText={(d: any) => `${d.firstName} ${d.lastName}`}
          labelSize={0.5}
          labelColor={() => "rgba(255,255,255,0.9)"}
          labelAltitude={0.04}
          labelDotRadius={0}
          labelResolution={4}
          // Pulsing ring on selected marker
          ringsData={selected ? [selected] : []}
          ringLat={(d: any) => d.lat}
          ringLng={(d: any) => d.lng}
          ringColor={() => ["rgba(196,30,58,0.7)", "rgba(196,30,58,0)"]}
          ringMaxRadius={4}
          ringPropagationSpeed={2}
          ringRepeatPeriod={900}
          onGlobeReady={onGlobeReady}
        />

        {/* "Click a marker" hint */}
        {ready && !selected && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 text-[10px] text-gray-600 tracking-[0.2em] uppercase pointer-events-none select-none whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-crimson-600 animate-pulse" />
            Click a marker to explore
          </div>
        )}

        {/* ── Profile card ── */}
        {selected && (
          <div
            key={selected.id}
            className="absolute inset-x-3 top-3 sm:inset-x-auto sm:top-4 sm:right-4 sm:w-72 bg-white text-black shadow-2xl z-20 animate-fade-up"
          >
            {/* Crimson accent bar */}
            <div className="h-1 bg-crimson-600" />

            <div className="relative p-5">
              {/* Close */}
              <button
                onClick={handleClose}
                className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center text-gray-400 hover:text-black hover:bg-gray-100 transition-colors rounded"
                aria-label="Close profile"
              >
                <X size={13} />
              </button>

              {/* Initials avatar */}
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-crimson-700 to-crimson-950 flex items-center justify-center text-white font-bold text-lg font-editorial mb-4 select-none">
                {selected.firstName[0]}
                {selected.lastName[0]}
              </div>

              {/* Name */}
              <h3 className="font-editorial text-xl font-bold leading-snug pr-8">
                {selected.firstName} {selected.lastName}
              </h3>

              {/* Location */}
              <div className="flex items-center gap-1.5 mt-1.5">
                <MapPin size={10} className="text-crimson-600 shrink-0" />
                <span className="text-[11px] text-gray-400">{selected.location}</span>
              </div>

              {/* Expertise tag */}
              <span className="mt-3 inline-block text-[9px] tracking-[0.18em] uppercase font-semibold bg-red-50 text-crimson-600 border border-crimson-200 px-3 py-1">
                {selected.expertise}
              </span>

              {/* Bio */}
              <p className="mt-3 pt-3 border-t border-gray-100 text-[11px] text-gray-500 leading-relaxed">
                {selected.bio}
              </p>

              {/* LinkedIn link */}
              <a
                href={selected.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-crimson-600 hover:text-crimson-700 transition-colors"
              >
                <ExternalLink size={11} />
                LinkedIn Profile
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
