"use client";

import { useState } from "react";
import {
  MapPin, ChevronDown, Search, Sun, Globe, Bell, User, ChevronRight, Settings
} from "lucide-react";
import { mockUser, mockWeather, languages } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { MobileSidebar } from "./FanSidebar";

interface FanTopBarProps {
  activeSection?: string;
  onSectionChange?: (section: string) => void;
}

export function FanTopBar({ activeSection, onSectionChange }: FanTopBarProps) {
  const [langOpen, setLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState("EN");
  const [notifications, setNotifications] = useState(3);

  return (
    <header className="h-14 border-b border-white/8 flex items-center gap-3 px-4 bg-[#0D1525]/95 backdrop-blur-sm sticky top-0 z-30">
      {/* Mobile menu */}
      <div className="lg:hidden">
        <MobileSidebar activeSection={activeSection} onSectionChange={onSectionChange} />
      </div>

      {/* Location */}
      <div className="hidden sm:flex items-center gap-2 min-w-[180px]">
        <MapPin className="w-4 h-4 text-brand-green flex-shrink-0" />
        <div>
          <div className="text-white text-sm font-medium flex items-center gap-1">
            {mockUser.stadium}
            <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
          </div>
          <div className="text-gray-400 text-xs">{mockUser.location}</div>
        </div>
      </div>

      {/* Divider */}
      <div className="hidden sm:block w-px h-8 bg-white/10" />

      {/* Search */}
      <div className="flex-1 max-w-md relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
        <input
          type="text"
          placeholder="Search for anything..."
          className="w-full h-9 pl-9 pr-4 rounded-lg bg-white/5 border border-white/10 text-sm text-gray-300 placeholder:text-gray-500 focus:outline-none focus:border-brand-green/50 focus:bg-white/8 transition-all"
        />
      </div>

      <div className="flex items-center gap-2 ml-auto">
        {/* Weather */}
        <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5">
          <Sun className="w-4 h-4 text-yellow-400" />
          <span className="text-sm font-medium text-white">{mockWeather.temp}</span>
          <span className="text-xs text-gray-400">{mockWeather.condition}</span>
        </div>

        {/* Language */}
        <div className="relative">
          <button
            onClick={() => setLangOpen(!langOpen)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
          >
            <Globe className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-white">{selectedLang}</span>
            <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
          </button>

          {langOpen && (
            <div className="absolute right-0 top-full mt-2 w-44 rounded-xl bg-[#1a2540] border border-white/10 shadow-xl z-50 overflow-hidden">
              <div className="py-1 max-h-60 overflow-y-auto">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => { setSelectedLang(lang.code); setLangOpen(false); }}
                    className={cn(
                      "w-full flex items-center justify-between px-4 py-2.5 text-sm transition-colors",
                      selectedLang === lang.code
                        ? "text-brand-green bg-brand-green/10 hover:bg-brand-green/20 hover:text-brand-green-light"
                        : "text-gray-300 hover:bg-white/5"
                    )}
                  >
                    <span>{lang.name}</span>
                    <span className="text-xs text-gray-500">{lang.code}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg hover:bg-white/5 transition-colors">
          <Bell className="w-5 h-5 text-gray-300" />
          {notifications > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-brand-green text-black text-[9px] font-bold flex items-center justify-center">
              {notifications}
            </span>
          )}
        </button>

        {/* User */}
        <button className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-lg hover:bg-white/5 transition-colors">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-green to-blue-500 flex items-center justify-center text-black font-bold text-sm">
            {mockUser.name[0]}
          </div>
          <div className="hidden sm:block text-left">
            <div className="text-white text-xs font-medium">Hi, {mockUser.name}!</div>
            <div className="text-gray-400 text-[10px]">Fan ID: {mockUser.fanId}</div>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-gray-400 hidden sm:block" />
        </button>
      </div>
    </header>
  );
}
