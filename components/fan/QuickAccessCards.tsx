"use client";

import { motion } from "framer-motion";
import { Navigation, Users, UtensilsCrossed, Bus, ShoppingBag, Settings } from "lucide-react";

const cards = [
  {
    icon: Navigation,
    iconBg: "bg-violet-500/20",
    iconColor: "text-violet-400",
    title: "Smart Navigation",
    desc: "Get turn-by-turn directions inside the stadium",
  },
  {
    icon: Users,
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
    title: "Crowd Status",
    desc: "Check real-time crowd levels at gates & zones",
  },
  {
    icon: UtensilsCrossed,
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    title: "Food & Beverages",
    desc: "Explore menus, wait times & offers near you",
  },
  {
    icon: Bus,
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    title: "Transport",
    desc: "Find the best way to reach and exit the stadium",
  },
  {
    icon: ShoppingBag,
    iconBg: "bg-pink-500/20",
    iconColor: "text-pink-400",
    title: "Merchandise",
    desc: "Official FIFA merchandise stores and exclusive collections",
  },
];

export function QuickAccessCards() {
  return (
    <div className="mb-5">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-white">Quick Access</h2>
        <button className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-brand-green transition-colors">
          <Settings className="w-3.5 h-3.5" />
          Customize
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {cards.map((card, i) => (
          <motion.button
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="flex flex-col items-center text-center p-4 rounded-xl glass-card hover:border-brand-green/30 hover:bg-white/6 transition-all duration-200 group cursor-pointer"
          >
            <div className={`p-3 rounded-xl ${card.iconBg} mb-3 group-hover:scale-110 transition-transform duration-200`}>
              <card.icon className={`w-5 h-5 ${card.iconColor}`} />
            </div>
            <div className="font-semibold text-white text-xs mb-1">{card.title}</div>
            <div className="text-gray-400 text-[10px] leading-relaxed">{card.desc}</div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
