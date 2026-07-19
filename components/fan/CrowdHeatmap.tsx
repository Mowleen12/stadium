"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ExternalLink, RefreshCw } from "lucide-react";
import { mockCrowdZones } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const densityConfig = [
  { label: "Low", color: "#22c55e", bgClass: "bg-green-500" },
  { label: "Moderate", color: "#eab308", bgClass: "bg-yellow-500" },
  { label: "High", color: "#f97316", bgClass: "bg-orange-500" },
  { label: "Very High", color: "#ef4444", bgClass: "bg-red-500" },
];

function getDensityColor(density: number): string {
  if (density < 30) return "#22c55e";
  if (density < 55) return "#eab308";
  if (density < 75) return "#f97316";
  return "#ef4444";
}

export function CrowdHeatmap() {
  const [lastUpdated, setLastUpdated] = useState("2 min ago");
  const [zones, setZones] = useState(mockCrowdZones);

  const refresh = () => {
    // Simulate small data changes
    setZones(zones.map(z => ({
      ...z,
      density: Math.max(10, Math.min(95, z.density + (Math.random() * 10 - 5))),
    })));
    setLastUpdated("just now");
    setTimeout(() => setLastUpdated("1 min ago"), 60000);
  };

  return (
    <div className="glass-card rounded-2xl p-4 h-full">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-sm font-semibold text-white">Live Crowd Heatmap</h2>
          <p className="text-xs text-gray-400 mt-0.5">Real-time density inside the stadium</p>
        </div>
        <Link href="#" className="flex items-center gap-1 text-xs text-brand-green hover:text-brand-green-light transition-colors">
          View Full Map <ExternalLink className="w-3 h-3" />
        </Link>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-3 mb-4">
        {densityConfig.map((d) => (
          <div key={d.label} className="flex items-center gap-1.5">
            <div className={`w-2.5 h-2.5 rounded-full ${d.bgClass}`} />
            <span className="text-[10px] text-gray-400">{d.label}</span>
          </div>
        ))}
      </div>

      {/* Stadium SVG Map */}
      <div className="flex justify-center mb-4">
        <svg
          viewBox="0 0 280 200"
          className="w-full max-w-xs"
          style={{ filter: "drop-shadow(0 0 20px rgba(0,200,150,0.1))" }}
        >
          {/* Outer boundary */}
          <ellipse cx="140" cy="100" rx="130" ry="88" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />

          {/* Field */}
          <ellipse cx="140" cy="100" rx="62" ry="44" fill="#1a3a1a" stroke="rgba(0,200,150,0.3)" strokeWidth="1" />
          {/* Field lines */}
          <line x1="140" y1="56" x2="140" y2="144" stroke="rgba(0,200,150,0.2)" strokeWidth="0.5" />
          <ellipse cx="140" cy="100" rx="14" ry="10" fill="none" stroke="rgba(0,200,150,0.2)" strokeWidth="0.5" />
          <circle cx="140" cy="100" r="2" fill="rgba(0,200,150,0.4)" />

          {/* North Stand */}
          <path
            d="M 60 15 Q 140 5 220 15 L 200 56 Q 140 48 80 56 Z"
            fill={getDensityColor(zones[0]?.density ?? 0)}
            opacity="0.7"
          />
          {/* South Stand */}
          <path
            d="M 60 185 Q 140 195 220 185 L 200 144 Q 140 152 80 144 Z"
            fill={getDensityColor(zones[1]?.density ?? 0)}
            opacity="0.7"
          />
          {/* West Stand */}
          <path
            d="M 10 30 Q 5 100 10 170 L 80 144 Q 76 100 80 56 Z"
            fill={getDensityColor(zones[3]?.density ?? 0)}
            opacity="0.7"
          />
          {/* East Stand */}
          <path
            d="M 270 30 Q 275 100 270 170 L 200 144 Q 204 100 200 56 Z"
            fill={getDensityColor(zones[2]?.density ?? 0)}
            opacity="0.7"
          />

          {/* Gates */}
          {[
            { x: 106, y: 11, gate: "G1", d: zones[4] },
            { x: 140, y: 8, gate: "G2", d: zones[5] },
            { x: 174, y: 11, gate: "G3", d: zones[6] },
            { x: 8, y: 85, gate: "G7", d: zones[10] },
            { x: 260, y: 85, gate: "G5", d: zones[8] },
          ].map((g) => (
            <g key={g.gate}>
              <circle cx={g.x} cy={g.y} r="7" fill={getDensityColor(g.d?.density ?? 0)} opacity="0.9" />
              <text x={g.x} y={g.y + 1} textAnchor="middle" dominantBaseline="middle" fontSize="5" fill="white" fontWeight="bold">
                {g.gate}
              </text>
            </g>
          ))}

          {/* Center label */}
          <text x="140" y="98" textAnchor="middle" fontSize="5" fill="rgba(255,255,255,0.3)" fontWeight="bold">FIELD</text>
        </svg>
      </div>

      {/* Zone table */}
      <div className="space-y-1">
        {zones.slice(0, 4).map((zone) => (
          <div key={zone.zone} className="flex items-center justify-between">
            <span className="text-xs text-gray-400">{zone.zone}</span>
            <div className="flex items-center gap-2">
              <div className="w-20 h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${zone.density}%`, backgroundColor: getDensityColor(zone.density) }}
                />
              </div>
              <span className="text-[10px] font-medium w-14 text-right" style={{ color: getDensityColor(zone.density) }}>
                {zone.level}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-3 pt-2 border-t border-white/8">
        <span className="text-[10px] text-gray-500 flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-brand-green live-indicator" />
          Last updated: {lastUpdated}
        </span>
        <button onClick={refresh} className="text-[10px] text-brand-green hover:text-brand-green-light flex items-center gap-1 transition-colors">
          <RefreshCw className="w-3 h-3" />
          Refresh
        </button>
      </div>
    </div>
  );
}
