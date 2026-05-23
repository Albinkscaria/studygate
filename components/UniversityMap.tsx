"use client";
import { useState } from "react";
import { universities as allUnis } from "./universityData";

export function UniversityMap() {
  const [activeCity, setActiveCity] = useState<string | null>(null);

  const cityAreas = [
    { city: "Berlin", points: "68,15 92,18 86,42 64,38", labelX: 80, labelY: 25 },
    { city: "Hamburg", points: "62,10 74,10 82,24 68,24", labelX: 72, labelY: 20 },
    { city: "Dresden", points: "72,34 90,38 86,56 68,54", labelX: 80, labelY: 42 },
    { city: "Frankfurt", points: "42,42 58,44 62,58 46,56", labelX: 52, labelY: 52 },
    { city: "Mannheim", points: "42,50 52,54 52,64 44,62", labelX: 48, labelY: 58 },
    { city: "Heidelberg", points: "42,58 50,62 50,72 40,70", labelX: 46, labelY: 66 },
    { city: "Cologne", points: "34,34 50,36 46,50 34,46", labelX: 42, labelY: 42 },
    { city: "Aachen", points: "26,34 40,36 36,50 26,46", labelX: 34, labelY: 42 },
    { city: "Munich", points: "56,66 80,72 76,86 58,86", labelX: 68, labelY: 76 },
    { city: "Stuttgart", points: "50,60 64,64 62,76 50,72", labelX: 58, labelY: 68 },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto mt-8">
      <div className="relative rounded-sm overflow-hidden shadow-lg bg-gradient-to-br from-[#fff8ee] via-[#f5efe6] to-[#ece4db] border border-[#d9c9b8]" style={{ minHeight: 460 }}>
        <div className="absolute inset-0 opacity-60 bg-[radial-gradient(circle_at_top_left,_rgba(193,142,80,0.18),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(0,0,0,0.05),_transparent_24%)]" />
        <div className="absolute inset-0 p-4 pointer-events-none">
          <div className="absolute top-6 left-6 w-28 h-28 rounded-full bg-[#f8e7d8]/80 blur-2xl" />
          <div className="absolute bottom-8 right-8 w-20 h-20 rounded-full bg-[#c1121f]/10 blur-2xl" />
        </div>

        <div className="relative h-full px-6 py-8">
          <div className="absolute left-8 top-8 text-xs uppercase tracking-[0.34em] text-stone-brown/80 font-semibold">
            Germany Network
          </div>
          <div className="absolute right-8 top-8 text-right">
            <div className="text-sm font-semibold text-dust-grey">Hover a city</div>
            <div className="text-xs text-stone-brown">to see partner colleges</div>
          </div>

          <div className="relative w-full h-full rounded-sm border border-[#f1e7dc] shadow-inner bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.96),_rgba(248,244,240,0.95)_45%,_rgba(228,214,197,0.75)_100%)] overflow-hidden">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
              <defs>
                <linearGradient id="mapBgGradient" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#fffdf7" />
                  <stop offset="100%" stopColor="#f4ede1" />
                </linearGradient>
                <filter id="mapShadow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#b99c80" floodOpacity="0.18" />
                </filter>
              </defs>
              <rect x="0" y="0" width="100" height="100" fill="url(#mapBgGradient)" />
              <path d="M12 76 C24 68 30 50 38 44 C44 38 50 42 60 36 C70 30 78 22 88 18" fill="none" stroke="#d9c1a7" strokeWidth="1" opacity="0.9" />
              <path d="M8 32 C18 28 26 36 34 28 C44 18 52 16 60 22 C72 30 82 32 92 26" fill="none" stroke="#d9c1a7" strokeWidth="1" opacity="0.9" />
              {cityAreas.map(({ city, points, labelX, labelY }) => {
                const isActive = activeCity === city;
                return (
                  <g
                    key={city}
                    tabIndex={0}
                    role="button"
                    className="cursor-pointer"
                    onMouseEnter={() => setActiveCity(city)}
                    onMouseLeave={() => setActiveCity(null)}
                    onFocus={() => setActiveCity(city)}
                    onBlur={() => setActiveCity(null)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") setActiveCity(city);
                    }}
                  >
                    <polygon
                      points={points}
                      fill={isActive ? "#d7a67f" : "#f5e0c8"}
                      stroke="#b78e6f"
                      strokeWidth={isActive ? 0.9 : 0.7}
                      opacity={isActive ? 1 : 0.98}
                      filter={isActive ? "url(#mapShadow)" : undefined}
                    />
                    <circle cx={labelX} cy={labelY} r="1.3" fill="#8b6f5e" opacity="0.95" />
                    <text x={labelX} y={labelY + 4} textAnchor="middle" fontSize="3.2" fill="#7c664f" opacity={isActive ? 1 : 0.96} fontFamily="Inter, sans-serif">
                      {city}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="absolute left-1/2 bottom-6 -translate-x-1/2 text-center">
              {activeCity ? (
                <div className="inline-flex flex-col gap-2 rounded-3xl border border-[#d9c1a7] bg-white/95 px-5 py-4 shadow-2xl backdrop-blur-xl text-left max-w-sm">
                  <div className="font-jakarta text-sm font-semibold text-dust-grey">{activeCity}</div>
                  <div className="text-[10px] uppercase tracking-[0.28em] text-stone-brown">Partner Universities</div>
                  <div className="space-y-2">
                    {allUnis.filter((u) => u.city === activeCity).map((u) => (
                      <div key={u.name} className="rounded-2xl bg-[#f8f2ea] p-2 border border-[#f1e2d5]">
                        <div className="font-clash text-xs text-dust-grey leading-tight">{u.name}</div>
                        <div className="font-satoshi text-[10px] text-stone-brown mt-1">{u.rank} • {u.programs}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="inline-flex items-center gap-2 rounded-full border border-[#e3d3c1] bg-white/90 px-4 py-2 text-[11px] tracking-[0.18em] text-stone-brown shadow-sm">
                  Hover a city to reveal partner colleges
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 text-center text-sm text-stone-brown">
        Hover a city region to preview its supported colleges.
      </div>
    </div>
  );
}
