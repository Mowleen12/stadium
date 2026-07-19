"use client";

import { motion } from "framer-motion";
import { mockMatches } from "@/lib/mock-data";
import { Calendar, Clock, MapPin, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function UpcomingMatches() {
  return (
    <div className="glass-card rounded-2xl p-4 h-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-white">Upcoming Matches</h2>
        <button className="text-xs text-brand-green hover:text-brand-green-light transition-colors">
          View All
        </button>
      </div>

      <div className="space-y-3">
        {mockMatches.map((match, i) => (
          <motion.div
            key={match.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-3 rounded-xl bg-white/5 border border-white/8 hover:border-brand-green/30 transition-colors"
          >
            <div className="flex items-center justify-between mb-2">
              {/* Teams */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-xl">{match.homeFlag}</span>
                  <span className="text-white text-xs font-semibold">{match.homeTeam}</span>
                </div>
                <span className="text-gray-500 text-xs font-medium px-1.5 py-0.5 rounded bg-white/5">VS</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-xl">{match.awayFlag}</span>
                  <span className="text-white text-xs font-semibold">{match.awayTeam}</span>
                </div>
              </div>

              <button className="flex items-center gap-1 text-[10px] font-medium text-brand-green bg-brand-green/10 px-2 py-1 rounded-lg hover:bg-brand-green/20 hover:text-brand-green-light transition-colors">
                Match Details
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>

            <div className="flex items-center gap-3 text-[10px] text-gray-400">
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {match.date}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {match.time}
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {match.stadium}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
