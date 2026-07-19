"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const quickPills = [
  { icon: "🪑", label: "Find My Seat" },
  { icon: "🚻", label: "Nearest Washroom" },
  { icon: "🍔", label: "Best Food Nearby" },
  { icon: "🚦", label: "Gate Crowd Status" },
  { icon: "🚌", label: "Transport Options" },
];

interface HeroBannerProps {
  onChatMessage?: (msg: string) => void;
}

export function HeroBanner({ onChatMessage }: HeroBannerProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = (text?: string) => {
    const msg = text || query;
    if (msg.trim()) {
      onChatMessage?.(msg);
      setQuery("");
    }
  };

  return (
    <div className="relative rounded-2xl overflow-hidden mb-5">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=1200&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0F1E]/90 via-[#0A0F1E]/70 to-[#0A0F1E]/40" />

      <div className="relative z-10 p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-brand-green text-sm font-medium mb-2 flex items-center gap-2">
            <span>Welcome to the Fan Portal 👋</span>
          </p>
          <h1 className="text-3xl lg:text-4xl font-black text-white leading-tight mb-6">
            Your AI Companion
            <br />
            for an Unforgettable
            <br />
            <span className="text-brand-green">Experience.</span>
          </h1>

          {/* Search Bar */}
          <div className="relative max-w-xl mb-4">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              placeholder='Ask anything... (e.g., "Where is Gate 5?")'
              className="w-full h-12 pl-5 pr-14 rounded-xl bg-white text-gray-800 text-sm font-medium placeholder:text-gray-400 focus:outline-none shadow-lg"
            />
            <button
              onClick={() => handleSubmit()}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg bg-brand-green flex items-center justify-center hover:bg-brand-green-dark transition-colors"
            >
              <Send className="w-4 h-4 text-black" />
            </button>
          </div>

          {/* Quick action pills */}
          <div className="flex flex-wrap gap-2">
            {quickPills.map((pill) => (
              <button
                key={pill.label}
                onClick={() => handleSubmit(pill.label)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-white text-xs font-medium hover:bg-white/25 transition-colors"
              >
                <span>{pill.icon}</span>
                <span>{pill.label}</span>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
