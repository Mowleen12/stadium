"use client";

import { motion } from "framer-motion";
import { mockGateData } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { DoorOpen, Clock, Users } from "lucide-react";

const statusConfig: Record<string, { color: string; bg: string; text: string }> = {
  Low: { color: "bg-green-500", bg: "bg-green-500/10", text: "text-green-400" },
  Medium: { color: "bg-yellow-500", bg: "bg-yellow-500/10", text: "text-yellow-400" },
  High: { color: "bg-orange-500", bg: "bg-orange-500/10", text: "text-orange-400" },
  Critical: { color: "bg-red-500", bg: "bg-red-500/10", text: "text-red-400" },
};

export function GateManagement() {
  return (
    <div className="glass-card rounded-2xl p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-bold text-white flex items-center gap-2">
          <DoorOpen className="w-4 h-4 text-brand-green" />
          Gate Management
        </h2>
        <span className="text-[10px] text-gray-400">{mockGateData.length} gates active</span>
      </div>

      <div className="space-y-2">
        {mockGateData.map((gate, i) => {
          const config = statusConfig[gate.status];
          return (
            <motion.div
              key={gate.gate}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/8 transition-colors"
            >
              <div className={cn("w-2 h-2 rounded-full flex-shrink-0", config.color)} />
              <div className="w-14 font-semibold text-white text-xs">{gate.gate}</div>

              {/* Queue bar */}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-[9px] text-gray-500">Queue</span>
                  <span className="text-[9px] font-medium text-gray-300">{gate.queued} ppl</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className={cn("h-full rounded-full transition-all duration-700", config.color)}
                    style={{ width: `${Math.min(100, (gate.queued / 600) * 100)}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <Clock className="w-3 h-3 text-gray-500" />
                <span className="text-[10px] text-gray-300">{gate.waitMin}m</span>
              </div>

              <div className={cn("px-2 py-0.5 rounded-full text-[9px] font-semibold", config.bg, config.text)}>
                {gate.status}
              </div>

              <div className="text-[9px] text-gray-500 hidden sm:block">
                {gate.throughput}/hr
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
