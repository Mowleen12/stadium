"use client";

import { motion } from "framer-motion";
import {
  Users, DoorOpen, Activity, AlertTriangle, UserCheck, Leaf, TrendingUp, TrendingDown, Minus
} from "lucide-react";
import { mockKPIs } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
  users: Users,
  gate: DoorOpen,
  heatmap: Activity,
  alert: AlertTriangle,
  staff: UserCheck,
  leaf: Leaf,
};

const colorMap: Record<string, { text: string; bg: string; border: string }> = {
  green: { text: "text-brand-green", bg: "bg-brand-green/10", border: "border-brand-green/20" },
  blue: { text: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" },
  orange: { text: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/20" },
  red: { text: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/20" },
  purple: { text: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/20" },
};

export function KPICards() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 mb-5">
      {mockKPIs.map((kpi, i) => {
        const Icon = iconMap[kpi.icon] || Activity;
        const colors = colorMap[kpi.color] || colorMap.green;
        const TrendIcon = kpi.trend === "up" ? TrendingUp : kpi.trend === "down" ? TrendingDown : Minus;
        const trendColor = kpi.trend === "up" ? "text-brand-green" : kpi.trend === "down" ? "text-red-400" : "text-gray-400";

        return (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className={cn(
              "p-4 rounded-2xl glass-card border",
              colors.border
            )}
          >
            <div className={cn("inline-flex p-2 rounded-lg mb-3", colors.bg)}>
              <Icon className={cn("w-4 h-4", colors.text)} />
            </div>
            <div className="text-white font-black text-xl mb-0.5">{kpi.value}</div>
            <div className="text-gray-400 text-[10px] mb-2">{kpi.label}</div>
            <div className={cn("flex items-center gap-1 text-[10px] font-medium", trendColor)}>
              <TrendIcon className="w-3 h-3" />
              {kpi.change}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
