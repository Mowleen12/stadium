"use client";

import { motion } from "framer-motion";
import { mockOrgAlerts } from "@/lib/mock-data";
import { getAlertSeverityStyles } from "@/lib/utils";
import { AlertTriangle, CheckCircle, Clock, User } from "lucide-react";
import { cn } from "@/lib/utils";

const severityOrder = { critical: 0, high: 1, medium: 2, low: 3 };

export function OrgAlertsPanel() {
  const sorted = [...mockOrgAlerts].sort(
    (a, b) => (severityOrder[a.severity as keyof typeof severityOrder] ?? 4) -
              (severityOrder[b.severity as keyof typeof severityOrder] ?? 4)
  );

  return (
    <div className="glass-card rounded-2xl p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-bold text-white flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-orange-400" />
          Active Alerts
          <span className="px-1.5 py-0.5 rounded-full bg-red-500/20 text-red-400 text-[9px] font-bold">
            {sorted.filter((a) => a.status === "active").length}
          </span>
        </h2>
        <button className="text-xs text-brand-green hover:text-brand-green-light transition-colors">
          View All
        </button>
      </div>

      <div className="space-y-2">
        {sorted.map((alert, i) => {
          const styles = getAlertSeverityStyles(alert.severity);
          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className={cn(
                "p-3 rounded-xl border",
                styles.bg,
                styles.border
              )}
            >
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  <div className={cn("w-2 h-2 rounded-full flex-shrink-0 mt-0.5", styles.dot)} />
                  <div className="text-white text-xs font-semibold">{alert.title}</div>
                </div>
                <span
                  className={cn(
                    "flex-shrink-0 px-1.5 py-0.5 rounded-full text-[9px] font-bold uppercase",
                    styles.badge
                  )}
                >
                  {alert.severity}
                </span>
              </div>
              <p className="text-gray-300 text-[10px] leading-relaxed mb-2 ml-4">{alert.message}</p>
              <div className="flex items-center gap-3 ml-4">
                <div className="flex items-center gap-1 text-[9px] text-gray-500">
                  <Clock className="w-3 h-3" />
                  {alert.time}
                </div>
                <div className="flex items-center gap-1 text-[9px] text-gray-500">
                  <User className="w-3 h-3" />
                  {alert.assignedTo}
                </div>
                <div
                  className={cn(
                    "ml-auto text-[9px] font-medium px-2 py-0.5 rounded-full",
                    alert.status === "resolved"
                      ? "bg-green-500/20 text-green-400"
                      : alert.status === "acknowledged"
                      ? "bg-yellow-500/20 text-yellow-400"
                      : "bg-red-500/20 text-red-400"
                  )}
                >
                  {alert.status}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
