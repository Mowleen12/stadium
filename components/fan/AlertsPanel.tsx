"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Info, CheckCircle, XCircle, ChevronRight } from "lucide-react";
import { mockAlerts } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const alertConfig = {
  warning: {
    icon: AlertTriangle,
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/20",
    iconColor: "text-yellow-400",
    dotColor: "bg-yellow-500",
  },
  info: {
    icon: Info,
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    iconColor: "text-blue-400",
    dotColor: "bg-blue-500",
  },
  success: {
    icon: CheckCircle,
    bg: "bg-green-500/10",
    border: "border-green-500/20",
    iconColor: "text-green-400",
    dotColor: "bg-green-500",
  },
  error: {
    icon: XCircle,
    bg: "bg-red-500/10",
    border: "border-red-500/20",
    iconColor: "text-red-400",
    dotColor: "bg-red-500",
  },
};

export function AlertsPanel() {
  return (
    <div className="glass-card rounded-2xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-white">Important Alerts</h3>
        <button className="text-xs text-brand-green hover:text-brand-green-light transition-colors">
          View All
        </button>
      </div>

      <div className="space-y-2">
        {mockAlerts.map((alert, i) => {
          const config = alertConfig[alert.type as keyof typeof alertConfig];
          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "flex items-start gap-2.5 p-2.5 rounded-xl border",
                config.bg,
                config.border
              )}
            >
              <config.icon className={cn("w-4 h-4 flex-shrink-0 mt-0.5", config.iconColor)} />
              <div className="flex-1 min-w-0">
                <div className="text-white text-xs font-semibold">{alert.title}</div>
                <div className="text-gray-400 text-[10px] mt-0.5 leading-relaxed">{alert.message}</div>
              </div>
              <div className="text-gray-500 text-[9px] flex-shrink-0">{alert.time}</div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export function NeedHelpPanel() {
  return (
    <div className="glass-card rounded-2xl p-4">
      <h3 className="text-sm font-semibold text-white mb-3">Need Help?</h3>
      <button className="w-full py-2.5 rounded-xl border border-white/20 text-white text-xs font-medium hover:bg-white/5 transition-colors">
        Contact Support
      </button>
    </div>
  );
}
