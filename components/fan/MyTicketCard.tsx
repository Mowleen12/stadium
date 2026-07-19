"use client";

import { mockTicket } from "@/lib/mock-data";
import { Calendar, Clock, MapPin, Armchair } from "lucide-react";
import Link from "next/link";

export function MyTicketCard() {
  return (
    <div className="glass-card rounded-2xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-white">My Ticket</h3>
        <button className="text-xs text-brand-green hover:text-brand-green-light transition-colors">
          View Ticket
        </button>
      </div>

      <div className="flex gap-3">
        <div className="flex-1">
          <div className="text-gray-400 text-[10px] mb-0.5">Match {mockTicket.matchNumber}</div>
          <div className="text-white font-bold text-sm">
            {mockTicket.homeTeam}{" "}
            <span className="text-brand-green text-xs">vs</span>{" "}
            {mockTicket.awayTeam}
          </div>

          <div className="mt-2 space-y-1">
            <div className="flex items-center gap-1.5 text-[10px] text-gray-400">
              <Calendar className="w-3 h-3 flex-shrink-0" />
              {mockTicket.date} · {mockTicket.time}
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-gray-400">
              <MapPin className="w-3 h-3 flex-shrink-0" />
              {mockTicket.stadium}
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-gray-400">
              <Armchair className="w-3 h-3 flex-shrink-0" />
              {mockTicket.section} · {mockTicket.row} · {mockTicket.seat}
            </div>
          </div>
        </div>

        {/* QR Code */}
        <div className="flex-shrink-0">
          <div className="w-16 h-16 rounded-lg bg-white p-1.5 flex items-center justify-center">
            <svg viewBox="0 0 60 60" className="w-full h-full">
              {/* Simplified QR pattern */}
              {[0,12,24,36,48].map((x) =>
                [0,12,24,36,48].map((y) => (
                  Math.random() > 0.5 ? (
                    <rect key={`${x}-${y}`} x={x} y={y} width="10" height="10" fill="#000" />
                  ) : null
                ))
              )}
              {/* Corner squares */}
              <rect x="0" y="0" width="24" height="24" fill="#000" rx="2" />
              <rect x="3" y="3" width="18" height="18" fill="white" rx="1" />
              <rect x="6" y="6" width="12" height="12" fill="#000" rx="1" />

              <rect x="36" y="0" width="24" height="24" fill="#000" rx="2" />
              <rect x="39" y="3" width="18" height="18" fill="white" rx="1" />
              <rect x="42" y="6" width="12" height="12" fill="#000" rx="1" />

              <rect x="0" y="36" width="24" height="24" fill="#000" rx="2" />
              <rect x="3" y="39" width="18" height="18" fill="white" rx="1" />
              <rect x="6" y="42" width="12" height="12" fill="#000" rx="1" />

              {/* Data cells */}
              <rect x="27" y="27" width="9" height="9" fill="#000" />
              <rect x="39" y="27" width="6" height="6" fill="#000" />
              <rect x="48" y="27" width="6" height="6" fill="#000" />
              <rect x="27" y="39" width="6" height="6" fill="#000" />
              <rect x="27" y="48" width="9" height="9" fill="#000" />
              <rect x="39" y="48" width="6" height="6" fill="#000" />
              <rect x="48" y="42" width="9" height="9" fill="#000" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
