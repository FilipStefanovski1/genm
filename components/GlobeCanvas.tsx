"use client";

// This file is imported only via next/dynamic({ ssr: false }) from
// GlobalMacedonianGlobe. Keeping the useRef and the Globe component in the
// same module means the ref never crosses a LoadableComponent boundary and
// globe.controls() / pointOfView() calls all work correctly.

import Globe from "react-globe.gl";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ExternalLink, MapPin, MousePointer2, X } from "lucide-react";
import { macedonianNetwork, type MacedoniaPerson } from "@/data/macedonianNetwork";

const COUNTRIES_URL = "/ne_110m_admin_0_countries.geojson";

// Flexible country name match: handles "United States" ↔ "United States of America",
// "Macedonia" ↔ "North Macedonia", "UAE" ↔ "United Arab Emirates", etc.
function nameMatches(polyName: string, memberCountry: string): boolean {
  const p = polyName.toLowerCase();
  const m = memberCountry.toLowerCase();
  return p === m || p.includes(m) || m.includes(p);
}

export default function GlobeCanvas() {
  const globeRef = useRef<any>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const [countries, setCountries] = useState<any[]>([]);
  const [selected, setSelected] = useState<MacedoniaPerson | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [canvasSize, setCanvasSize] = useState({ w: 800, h: 580 });
  const [ready, setReady] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);

  // Load country polygon GeoJSON
  useEffect(() => {
    fetch(COUNTRIES_URL)
      .then((r) => r.json())
      .then((d) => setCountries(d.features))
      .catch(() => {});
  }, []);

  // Precompute which polygon names contain at least one network member
  const memberPolygonNames = useMemo(() => {
    const names = new Set<string>();
    countries.forEach((poly) => {
      const polyName: string = poly?.properties?.NAME ?? poly?.properties?.ADMIN ?? "";
      if (macedonianNetwork.some((p) => nameMatches(polyName, p.country))) {
        names.add(polyName);
      }
    });
    return names;
  }, [countries]);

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

  // Auto-reset when the globe scrolls (mostly) out of view
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          setIsInteracting(false);
          setSelected(null);
          if (globeRef.current) globeRef.current.controls().autoRotate = true;
        }
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Escape key exits interaction mode
  useEffect(() => {
    if (!isInteracting) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsInteracting(false);
        setSelected(null);
        if (globeRef.current) globeRef.current.controls().autoRotate = true;
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isInteracting]);

  // Enable zoom only in interaction mode so page scrolling works normally otherwise
  useEffect(() => {
    if (!globeRef.current) return;
    globeRef.current.controls().enableZoom = isInteracting;
  }, [isInteracting]);

  // Once globe is ready: set view + auto-rotate
  const onGlobeReady = useCallback(() => {
    const g = globeRef.current;
    if (!g) return;
    setReady(true);
    g.pointOfView({ lat: 41.6, lng: 21.7, altitude: 2.4 }, 0);
    const c = g.controls();
    c.autoRotate = true;
    c.autoRotateSpeed = 0.35;
    c.enableZoom = false; // toggled by the isInteracting effect
    c.minPolarAngle = Math.PI * 0.15;
    c.maxPolarAngle = Math.PI * 0.85;
    // Three.js OrbitControls sets touchAction='none'; restore pan-y so
    // vertical touch still scrolls the page when the overlay is active.
    const canvas = g.renderer().domElement as HTMLCanvasElement;
    canvas.style.touchAction = "pan-y";
  }, []);

  // Click a country polygon → zoom to show all members in that country
  const handlePolygonClick = useCallback((polygon: any) => {
    const polyName: string = polygon?.properties?.NAME ?? polygon?.properties?.ADMIN ?? "";
    const group = macedonianNetwork.filter((p) => nameMatches(polyName, p.country));
    if (group.length === 0) return;

    const avgLat = group.reduce((s, p) => s + p.lat, 0) / group.length;
    const avgLng = group.reduce((s, p) => s + p.lng, 0) / group.length;
    // Tighter altitude for single member, slightly wider for a group
    const altitude = group.length === 1 ? 1.4 : 1.1;
    const lngOffset = window.innerWidth >= 640 ? -8 : 0;

    setIsInteracting(true);
    setSelected(null);
    const g = globeRef.current;
    if (!g) return;
    g.controls().autoRotate = false;
    g.pointOfView({ lat: avgLat - 2, lng: avgLng + lngOffset, altitude }, 750);
  }, []);

  // Click a marker → show profile card
  const handlePointClick = useCallback((point: object) => {
    const person = point as MacedoniaPerson;
    setSelected(person);
    const g = globeRef.current;
    if (!g) return;
    g.controls().autoRotate = false;
    const lngOffset = window.innerWidth >= 640 ? -12 : 0;
    g.pointOfView(
      { lat: person.lat - 3, lng: person.lng + lngOffset, altitude: 1.7 },
      750
    );
  }, []);

  const handleClose = useCallback(() => {
    setSelected(null);
    if (globeRef.current) globeRef.current.controls().autoRotate = true;
  }, []);

  const polygonCapColor = useCallback(
    (poly: object) => {
      const name: string = (poly as any)?.properties?.NAME ?? "";
      return memberPolygonNames.has(name)
        ? "rgba(80,10,18,0.82)"   // crimson tint for countries with members
        : "rgba(10,10,22,0.88)";  // default dark
    },
    [memberPolygonNames]
  );

  const polygonStrokeColor = useCallback(
    (poly: object) => {
      const name: string = (poly as any)?.properties?.NAME ?? "";
      return memberPolygonNames.has(name)
        ? "rgba(196,30,58,0.35)"  // visible crimson border
        : "rgba(200,200,240,0.08)";
    },
    [memberPolygonNames]
  );

  const pointColor = useCallback(
    (d: object) => {
      const p = d as MacedoniaPerson;
      if (selected?.id === p.id) return "#ffffff";
      if (hovered === p.id) return "#FF3355";
      return "#C41E3A";
    },
    [selected, hovered]
  );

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
    <div
      ref={wrapperRef}
      className="relative w-full h-[400px] md:h-[540px] lg:h-[640px]"
    >
      <Globe
        ref={globeRef}
        width={canvasSize.w}
        height={canvasSize.h}
        backgroundColor="rgba(0,0,0,0)"
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
        atmosphereColor="#6B0000"
        atmosphereAltitude={0.14}
        polygonsData={countries}
        polygonCapColor={polygonCapColor}
        polygonSideColor={() => "rgba(40,40,70,0.12)"}
        polygonStrokeColor={polygonStrokeColor}
        polygonAltitude={0.002}
        onPolygonClick={handlePolygonClick}
        pointsData={macedonianNetwork}
        pointLat="lat"
        pointLng="lng"
        pointColor={pointColor}
        pointAltitude={0.016}
        pointRadius={pointRadius}
        pointsMerge={false}
        onPointClick={handlePointClick}
        onPointHover={(p: any) => setHovered(p?.id ?? null)}
        labelsData={hoveredPerson ? [hoveredPerson] : []}
        labelLat="lat"
        labelLng="lng"
        labelText={(d: any) => `${d.firstName} ${d.lastName}`}
        labelSize={0.5}
        labelColor={() => "rgba(255,255,255,0.9)"}
        labelAltitude={0.04}
        labelDotRadius={0}
        labelResolution={4}
        ringsData={selected ? [selected] : []}
        ringLat={(d: any) => d.lat}
        ringLng={(d: any) => d.lng}
        ringColor={() => ["rgba(196,30,58,0.7)", "rgba(196,30,58,0)"]}
        ringMaxRadius={4}
        ringPropagationSpeed={2}
        ringRepeatPeriod={900}
        onGlobeReady={onGlobeReady}
      />

      {/* Scroll protection overlay — plain div so wheel/touch bubbles to page */}
      {!isInteracting && (
        <div
          className="absolute inset-0 z-10 flex items-end justify-center pb-8 cursor-pointer group"
          style={{ touchAction: "pan-y" }}
          onClick={() => { if (ready) setIsInteracting(true); }}
        >
          {ready && (
            <>
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              <div className="relative flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-white/20 px-5 py-2.5 text-white text-[11px] tracking-[0.2em] uppercase font-medium transition-all duration-300 group-hover:bg-white/20 group-hover:border-white/40 group-hover:scale-105">
                <MousePointer2 size={13} className="text-crimson-400" />
                Click to explore
              </div>
            </>
          )}
        </div>
      )}

      {ready && isInteracting && !selected && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 text-[10px] text-gray-500 tracking-[0.2em] uppercase pointer-events-none select-none whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-crimson-600 animate-pulse" />
          Click a country or marker to explore
        </div>
      )}

      {/* Profile card */}
      {selected && (
        <div
          key={selected.id}
          className="absolute inset-x-3 top-3 sm:inset-x-auto sm:top-4 sm:right-4 sm:w-72 bg-white text-black shadow-2xl z-20 animate-fade-up"
        >
          <div className="h-1 bg-crimson-600" />
          <div className="relative p-5">
            <button
              onClick={handleClose}
              className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center text-gray-400 hover:text-black hover:bg-gray-100 transition-colors rounded"
              aria-label="Close profile"
            >
              <X size={13} />
            </button>
            {selected.image ? (
              <img
                src={selected.image}
                alt={`${selected.firstName} ${selected.lastName}`}
                className="w-14 h-14 rounded-full object-cover mb-4 select-none"
              />
            ) : (
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-crimson-700 to-crimson-950 flex items-center justify-center text-white font-bold text-lg font-editorial mb-4 select-none">
                {selected.firstName[0]}
                {selected.lastName[0]}
              </div>
            )}
            <h3 className="font-editorial text-xl font-bold leading-snug pr-8">
              {selected.firstName} {selected.lastName}
            </h3>
            <div className="flex items-center gap-1.5 mt-1.5">
              <MapPin size={10} className="text-crimson-600 shrink-0" />
              <span className="text-[11px] text-gray-400">{selected.location}</span>
            </div>
            <span className="mt-3 inline-block text-[9px] tracking-[0.18em] uppercase font-semibold bg-red-50 text-crimson-600 border border-crimson-200 px-3 py-1">
              {selected.expertise}
            </span>
            <p className="mt-3 pt-3 border-t border-gray-100 text-[11px] text-gray-500 leading-relaxed">
              {selected.bio}
            </p>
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

      {/* Esc hint */}
      {isInteracting && (
        <div className="absolute bottom-3 right-4 text-[9px] text-gray-700 tracking-widest uppercase pointer-events-none select-none">
          Press Esc to exit
        </div>
      )}
    </div>
  );
}
