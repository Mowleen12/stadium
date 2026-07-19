"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Users, DoorOpen, BadgeCheck, Bus, Bell, Leaf, BarChart2,
  Settings, ChevronRight, X, Menu, Shield, LogOut
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Overview", icon: LayoutDashboard, href: "/organizer" },
  { label: "Crowd Intelligence", icon: Users, href: "/organizer#crowd" },
  { label: "Gate Management", icon: DoorOpen, href: "/organizer#gates" },
  { label: "Staff Management", icon: BadgeCheck, href: "/organizer#staff" },
  { label: "Transportation", icon: Bus, href: "/organizer#transport" },
  { label: "Alerts", icon: Bell, href: "/organizer#alerts", badge: 3 },
  { label: "Sustainability", icon: Leaf, href: "/organizer#sustainability" },
  { label: "Analytics", icon: BarChart2, href: "/organizer#analytics" },
  { label: "Settings", icon: Settings, href: "/organizer#settings" },
];

interface OrgSidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export function OrganizerSidebar({ activeSection, onSectionChange }: OrgSidebarProps) {
  return (
    <aside className="w-56 flex-shrink-0 flex flex-col h-full border-r border-white/8">
      {/* Logo */}
      <div className="p-4 border-b border-white/8">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-brand-green/20 border border-brand-green/40 flex items-center justify-center">
            <Shield className="w-5 h-5 text-brand-green" />
          </div>
          <div>
            <div className="font-bold text-sm">
              <span className="text-white">Stadium</span>
            </div>
            <div className="text-[9px] text-gray-500">Organizer Portal</div>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto no-scrollbar">
        {navItems.map((item) => {
          const isActive = activeSection === item.label;
          return (
            <button
              key={item.label}
              onClick={() => onSectionChange(item.label)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-200 text-sm font-medium",
                isActive
                  ? "bg-brand-green text-white hover:bg-brand-green-light hover:text-white shadow-[0_0_16px_rgba(0,200,150,0.3)]"
                  : "text-gray-400 hover:text-white hover:bg-white/8"
              )}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              <span className="flex-1">{item.label}</span>
              {item.badge && !isActive && (
                <span className="w-5 h-5 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-white/8 space-y-2">
        <div className="flex items-center gap-2 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
            OM
          </div>
          <div>
            <div className="text-white text-xs font-medium">Organizer</div>
            <div className="text-gray-500 text-[9px]">MetLife Stadium</div>
          </div>
        </div>
        <Link
          href="/"
          className="flex items-center gap-2 px-3 py-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-colors text-xs"
        >
          <LogOut className="w-3.5 h-3.5" />
          Back to Home
        </Link>
      </div>
    </aside>
  );
}

export function MobileOrgSidebar({ activeSection, onSectionChange }: OrgSidebarProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)} className="lg:hidden p-2">
        <Menu className="w-6 h-6 text-gray-300" />
      </button>
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/60 z-40"
            />
            <motion.div
              initial={{ x: -240 }}
              animate={{ x: 0 }}
              exit={{ x: -240 }}
              className="fixed left-0 top-0 bottom-0 w-64 z-50 bg-[#0D1525] border-r border-white/10 flex flex-col"
            >
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <div className="font-bold text-sm">
                  <span className="text-white">Stadium</span>
                  <span className="text-gray-400 text-xs ml-2">Organizer</span>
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
                      onClick={() => { onSectionChange(item.label); setOpen(false); }}
                      className={cn(
                        "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all text-sm font-medium",
                        isActive ? "bg-brand-green text-white hover:bg-brand-green-light hover:text-white" : "text-gray-400 hover:text-white hover:bg-white/8"
                      )}
                    >
                      <item.icon className="w-4 h-4" />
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
