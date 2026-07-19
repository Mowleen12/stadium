"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home, Activity, Map, Navigation, Bus, UtensilsCrossed, Accessibility,
  Calendar, Ticket, HelpCircle, ChevronRight, Trophy, X, Menu
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Fan Portal", href: "/fan", icon: Home },
  { label: "Live Overview", href: "/fan#live", icon: Activity },
  { label: "Stadium Guide", href: "/fan#guide", icon: Map },
  { label: "Navigation", href: "/fan#navigation", icon: Navigation },
  { label: "Transport", href: "/fan#transport", icon: Bus },
  { label: "Food & Shops", href: "/fan#food", icon: UtensilsCrossed },
  { label: "Accessibility", href: "/fan#accessibility", icon: Accessibility },
  { label: "Match Info", href: "/fan#matches", icon: Calendar },
  { label: "My Tickets", href: "/fan#tickets", icon: Ticket },
  { label: "Help & Support", href: "/fan#help", icon: HelpCircle },
];

interface FanSidebarProps {
  activeSection?: string;
  onSectionChange?: (section: string) => void;
}

export function FanSidebar({ activeSection = "Fan Portal", onSectionChange }: FanSidebarProps) {
  return (
    <aside className="w-[160px] xl:w-[168px] flex-shrink-0 flex flex-col h-full">
      {/* Logo */}
      <div className="p-4 border-b border-white/8">
        <Link href="/" className="flex flex-col items-center gap-1 group">
          <div className="relative">
            <svg viewBox="0 0 44 44" className="w-10 h-10">
              <circle cx="22" cy="22" r="20" fill="none" stroke="#00C896" strokeWidth="2" opacity="0.5" />
              <path d="M16 12 L22 8 L28 12 L30 20 L22 24 L14 20 Z" fill="#00C896" opacity="0.9" />
              <path d="M22 24 L28 28 L26 36 L18 36 L16 28 Z" fill="#00C896" opacity="0.6" />
              <circle cx="22" cy="16" r="3" fill="white" />
            </svg>
          </div>
          <div className="text-center">
            <div className="font-bold text-sm">
              <span className="text-white">Stadium</span>
            </div>
            <div className="text-[7px] text-gray-500 tracking-widest uppercase">FIFA World Cup 2026™</div>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 space-y-0.5 overflow-y-auto no-scrollbar px-2">
        {navItems.map((item) => {
          const isActive = activeSection === item.label;
          return (
            <button
              key={item.label}
              onClick={() => onSectionChange?.(item.label)}
              className={cn(
                "w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition-all duration-200 text-xs font-medium",
                isActive
                  ? "bg-brand-green text-white hover:bg-brand-green-light hover:text-white shadow-[0_0_16px_rgba(0,200,150,0.4)]"
                  : "text-gray-400 hover:text-white hover:bg-white/8"
              )}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Trophy / Bottom */}
      <div className="p-3 border-t border-white/8">
        <div className="p-3 rounded-xl bg-brand-green/10 border border-brand-green/20 text-center">
          <Trophy className="w-8 h-8 text-yellow-400 mx-auto mb-1.5" />
          <div className="text-[9px] font-bold text-white leading-tight">FIFA WORLD CUP 2026™</div>
          <div className="text-[8px] text-gray-400 mt-0.5">UNITED STATES<br />CANADA | MEXICO</div>
          <Link
            href="/"
            className="mt-2 block text-[9px] text-brand-green hover:underline font-medium"
          >
            Explore Tournament →
          </Link>
        </div>
      </div>
    </aside>
  );
}

export function MobileSidebar({ activeSection, onSectionChange }: FanSidebarProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="lg:hidden p-2 text-gray-300 hover:text-white"
        aria-label="Open menu"
      >
        <Menu className="w-6 h-6" />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/60 z-40 lg:hidden"
            />
            <motion.div
              initial={{ x: -240 }}
              animate={{ x: 0 }}
              exit={{ x: -240 }}
              transition={{ type: "spring", damping: 25 }}
              className="fixed left-0 top-0 bottom-0 w-56 z-50 bg-[#0D1525] border-r border-white/10 flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <div className="font-bold text-base">
                  <span className="text-white">Stadium</span>
                </div>
                <button onClick={() => setOpen(false)}>
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>
              <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
                {navItems.map((item) => {
                  const isActive = activeSection === item.label;
                  return (
                    <button
                      key={item.label}
                      onClick={() => { onSectionChange?.(item.label); setOpen(false); }}
                      className={cn(
                        "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200 text-sm font-medium",
                        isActive
                          ? "bg-brand-green text-white hover:bg-brand-green-light hover:text-white"
                          : "text-gray-400 hover:text-white hover:bg-white/8"
                      )}
                    >
                      <item.icon className="w-4 h-4 flex-shrink-0" />
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
