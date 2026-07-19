"use client";

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend
} from "recharts";
import { mockCrowdTimeline } from "@/lib/mock-data";
import { Activity } from "lucide-react";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-dark px-3 py-2 rounded-xl border border-white/10 text-xs">
        <p className="text-gray-300 mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }}>
            {p.name}: {p.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function CrowdIntelligenceDashboard() {
  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-brand-green" />
            Crowd Timeline
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">Real-time attendance flow</p>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-brand-green">
          <div className="w-1.5 h-1.5 rounded-full bg-brand-green live-indicator" />
          Live
        </div>
      </div>

      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={mockCrowdTimeline} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="crowdGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00C896" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#00C896" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="time" tick={{ fontSize: 9, fill: "#6b7280" }} axisLine={false} tickLine={false} />
          <YAxis
            tick={{ fontSize: 9, fill: "#6b7280" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="attendance"
            stroke="#00C896"
            strokeWidth={2}
            fill="url(#crowdGrad)"
            dot={false}
            activeDot={{ r: 4, fill: "#00C896" }}
            name="Attendance"
          />
          <Area
            type="monotone"
            dataKey="capacity"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth={1}
            strokeDasharray="4 4"
            fill="none"
            dot={false}
            name="Capacity"
          />
        </AreaChart>
      </ResponsiveContainer>

      <div className="flex items-center gap-4 mt-3 pt-3 border-t border-white/8">
        <div className="flex items-center gap-2">
          <div className="w-3 h-0.5 bg-brand-green rounded" />
          <span className="text-[10px] text-gray-400">Attendance</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-0.5 bg-white/20 rounded border-dashed" />
          <span className="text-[10px] text-gray-400">Max Capacity</span>
        </div>
      </div>
    </div>
  );
}
