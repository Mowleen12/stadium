"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  MapPin, Clock, Info, CheckCircle2, AlertTriangle, ArrowRight,
  Sparkles, Bus, Train, Car, Calendar, Ticket, HelpCircle, UtensilsCrossed,
  Map, Navigation, Accessibility, User, Send, Compass, HelpCircle as HelpIcon, Search
} from "lucide-react";
import { FanSidebar } from "@/components/fan/FanSidebar";
import { FanTopBar } from "@/components/fan/FanTopBar";
import { HeroBanner } from "@/components/fan/HeroBanner";
import { QuickAccessCards } from "@/components/fan/QuickAccessCards";
import { CrowdHeatmap } from "@/components/fan/CrowdHeatmap";
import { UpcomingMatches } from "@/components/fan/UpcomingMatches";
import { NotificationBanner } from "@/components/fan/NotificationBanner";
import { AIChatPanel } from "@/components/fan/AIChatPanel";
import { MyTicketCard } from "@/components/fan/MyTicketCard";
import { AlertsPanel, NeedHelpPanel } from "@/components/fan/AlertsPanel";
import {
  mockTransportOptions,
  mockFoodVenues,
  mockMatches,
  mockTicket,
  mockAlerts
} from "@/lib/mock-data";

export default function FanPortal() {
  const [activeSection, setActiveSection] = useState("Fan Portal");
  const [pendingChatMsg, setPendingChatMsg] = useState<string | undefined>();
  const [directionsStep, setDirectionsStep] = useState(0);
  const [foodFilter, setFoodFilter] = useState("All");

  // Sync hash to activeSection
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === "#live") setActiveSection("Live Overview");
      else if (hash === "#guide") setActiveSection("Stadium Guide");
      else if (hash === "#navigation") setActiveSection("Navigation");
      else if (hash === "#transport") setActiveSection("Transport");
      else if (hash === "#food") setActiveSection("Food & Shops");
      else if (hash === "#accessibility") setActiveSection("Accessibility");
      else if (hash === "#matches") setActiveSection("Match Info");
      else if (hash === "#tickets") setActiveSection("My Tickets");
      else if (hash === "#help") setActiveSection("Help & Support");
      else if (hash === "" || hash === "#") setActiveSection("Fan Portal");
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleSectionChange = (section: string) => {
    setActiveSection(section);
    const map: Record<string, string> = {
      "Fan Portal": "",
      "Live Overview": "live",
      "Stadium Guide": "guide",
      "Navigation": "navigation",
      "Transport": "transport",
      "Food & Shops": "food",
      "Accessibility": "accessibility",
      "Match Info": "matches",
      "My Tickets": "tickets",
      "Help & Support": "help",
    };
    window.location.hash = map[section] || "";
  };

  const handleHeroSearch = (msg: string) => {
    setPendingChatMsg(msg);
    handleSectionChange("Help & Support");
  };

  // Steps for local seat routing
  const routingSteps = [
    { title: "Arrival Gate", desc: "Enter stadium grounds via Gate 7 (shortest queue time)." },
    { title: "Level 1 Escalators", desc: "Scan your ticket at Turnstile 7B, head straight for 40 meters, then take Escalator East up to Level 2." },
    { title: "Outer Concourse Walk", desc: "Exit Escalator East on Level 2, turn right, and walk along the concourse past Concessions K5." },
    { title: "Section Entry", desc: "Enter Section 112 aisle entry. Row 18 is approximately halfway down the aisle steps. Seat 15 is on your left." }
  ];

  return (
    <div className="h-screen flex bg-[#0A0F1E] overflow-hidden text-gray-100">
      {/* Sidebar – hidden on mobile, visible lg+ */}
      <div className="hidden lg:flex">
        <FanSidebar activeSection={activeSection} onSectionChange={handleSectionChange} />
      </div>

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Bar */}
        <FanTopBar activeSection={activeSection} onSectionChange={handleSectionChange} />

        {/* Content + Right Sidebar */}
        <div className="flex-1 flex overflow-hidden">
          {/* Main scrollable content */}
          <main className="flex-1 overflow-y-auto p-4 lg:p-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="space-y-6"
              >
                
                {/* 1. FAN PORTAL (HOME) OVERVIEW */}
                {activeSection === "Fan Portal" && (
                  <>
                    <HeroBanner onChatMessage={handleHeroSearch} />
                    <QuickAccessCards />
                    
                    {/* Two-column grid: Heatmap + Matches */}
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                      <CrowdHeatmap />
                      <UpcomingMatches />
                    </div>
                    <NotificationBanner />
                  </>
                )}

                {/* 2. LIVE OVERVIEW */}
                {activeSection === "Live Overview" && (
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                    <CrowdHeatmap />
                    <div className="space-y-6">
                      <AlertsPanel />
                      {/* Live Weather/Atmosphere */}
                      <div className="glass-card rounded-2xl p-5 border border-white/5">
                        <h3 className="text-sm font-semibold text-white mb-3">Live Venue Atmosphere</h3>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-3 bg-white/5 rounded-xl text-center">
                            <div className="text-[10px] text-gray-400 font-bold uppercase mb-1">Temperature</div>
                            <div className="text-xl font-bold text-white">24°C</div>
                            <div className="text-[9px] text-gray-500 mt-1">Sunny & Dry</div>
                          </div>
                          <div className="p-3 bg-white/5 rounded-xl text-center">
                            <div className="text-[10px] text-gray-400 font-bold uppercase mb-1">Decibel Level</div>
                            <div className="text-xl font-bold text-brand-green">88 dB</div>
                            <div className="text-[9px] text-gray-500 mt-1">Crowd roaring</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. STADIUM GUIDE */}
                {activeSection === "Stadium Guide" && (
                  <>
                    <div className="glass-card rounded-2xl p-5 border border-white/5">
                      <h3 className="text-sm font-bold text-white mb-3">MetLife Stadium Layout Overview</h3>
                      <div className="p-4 bg-white/5 border border-white/8 rounded-xl flex items-center justify-between text-xs mb-4">
                        <div>
                          <h4 className="font-semibold text-white">Level 1 - Ground Level</h4>
                          <p className="text-[10px] text-gray-400 mt-1">Access to Gates 1-8, Ticketing desks, and Field Suites.</p>
                        </div>
                        <span className="text-[10px] text-brand-green font-bold">14 Gates Active</span>
                      </div>
                      <div className="p-4 bg-white/5 border border-white/8 rounded-xl flex items-center justify-between text-xs mb-4">
                        <div>
                          <h4 className="font-semibold text-white">Level 2 - Concourse</h4>
                          <p className="text-[10px] text-gray-400 mt-1">Access to Sections 100-140, Food court, Concessions, Restrooms, First Aid.</p>
                        </div>
                        <span className="text-[10px] text-brand-green font-bold">Closest Restrooms</span>
                      </div>
                      <div className="p-4 bg-white/5 border border-white/8 rounded-xl flex items-center justify-between text-xs">
                        <div>
                          <h4 className="font-semibold text-white">Level 3 - Upper Tier</h4>
                          <p className="text-[10px] text-gray-400 mt-1">Access to Sections 200-280, Press suites, and open-air skyline view bars.</p>
                        </div>
                        <span className="text-[10px] text-brand-green font-bold">Skyline Bar</span>
                      </div>
                    </div>

                    <div className="glass-card rounded-2xl p-5 border border-white/5">
                      <h3 className="text-sm font-bold text-white mb-4">Frequently Asked Questions</h3>
                      <div className="space-y-3 text-xs">
                        {[
                          { q: "What items are prohibited in the stadium?", a: "No large bags (exceeding 12\"x6\"x12\"), laptops, video cameras, coolers, glass bottles, or laser pointers are allowed inside MetLife Stadium." },
                          { q: "Is re-entry permitted?", a: "No, re-entry is prohibited. Once your ticket barcode is scanned at the entrance, you cannot leave and scan back in." },
                          { q: "Are concessions cashless?", a: "Yes, MetLife Stadium is a 100% cashless venue. You can pay using major credit cards, debit cards, Google Pay, and Apple Pay." }
                        ].map((item, i) => (
                          <div key={i} className="p-3 bg-white/5 rounded-xl border border-white/5">
                            <div className="font-bold text-white mb-1 flex items-center gap-1.5">
                              <HelpCircle className="w-3.5 h-3.5 text-brand-green" />
                              {item.q}
                            </div>
                            <p className="text-gray-400 text-[10px] leading-relaxed ml-5">{item.a}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {/* 4. NAVIGATION / SEAT FINDER */}
                {activeSection === "Navigation" && (
                  <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                    {/* Seat Card */}
                    <div className="glass-card rounded-2xl p-5 border border-white/5 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[10px] text-brand-green font-bold uppercase tracking-wider">Your Seat Ticket</span>
                          <Ticket className="w-4 h-4 text-brand-green" />
                        </div>
                        <div className="text-2xl font-black text-white">{mockTicket.section}</div>
                        <div className="text-sm text-gray-300 mt-1">{mockTicket.row}, {mockTicket.seat}</div>
                        <p className="text-[10px] text-gray-500 mt-3">Match 17: {mockTicket.homeTeam} vs {mockTicket.awayTeam}</p>
                      </div>
                      <div className="mt-5 pt-3 border-t border-white/5">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span className="text-xs text-white">Entry Recommendation: Gate 7</span>
                        </div>
                      </div>
                    </div>

                    {/* Smart Direction Wayfinder */}
                    <div className="xl:col-span-2 glass-card rounded-2xl p-5 border border-white/5">
                      <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                        <Compass className="w-4 h-4 text-brand-green" />
                        Seat Route Wayfinder
                      </h3>
                      <div className="space-y-3">
                        {routingSteps.map((step, idx) => (
                          <div
                            key={idx}
                            onClick={() => setDirectionsStep(idx)}
                            className={`p-3 rounded-xl border transition-all cursor-pointer flex gap-3 items-start ${
                              directionsStep === idx
                                ? "bg-brand-green/10 border-brand-green"
                                : "bg-white/5 border-white/5 hover:border-white/10"
                            }`}
                          >
                            <div className={`w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-bold ${
                              directionsStep === idx ? "bg-brand-green text-black" : "bg-white/10 text-gray-400"
                            }`}>
                              {idx + 1}
                            </div>
                            <div>
                              <div className={`text-xs font-bold ${directionsStep === idx ? "text-white" : "text-gray-300"}`}>
                                {step.title}
                              </div>
                              <p className="text-[10px] text-gray-400 mt-0.5 leading-relaxed">{step.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 5. TRANSPORT STATUS */}
                {activeSection === "Transport" && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                      {mockTransportOptions.map((opt) => (
                        <div key={opt.id} className="glass-card rounded-2xl p-4 border border-white/5">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-lg bg-brand-green/10 border border-brand-green/20 flex items-center justify-center text-brand-green">
                                <Bus className="w-4 h-4" />
                              </div>
                              <div>
                                <div className="text-xs font-bold text-white">{opt.type}</div>
                                <div className="text-[9px] text-gray-400">{opt.route}</div>
                              </div>
                            </div>
                            <span className="px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 text-[9px] font-semibold">
                              {opt.status}
                            </span>
                          </div>
                          <div className="flex justify-between items-center text-xs mt-2 pt-2 border-t border-white/5">
                            <div className="text-gray-400">
                              Capacity: <span className="text-white font-medium">{opt.capacity}</span>
                            </div>
                            <div className="text-brand-green font-semibold">
                              Departure: {opt.nextDeparture}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="glass-card rounded-2xl p-5 border border-white/5">
                      <h3 className="text-sm font-bold text-white mb-3">Rideshare Pick-up Guidelines</h3>
                      <p className="text-xs text-gray-400 leading-relaxed">
                        Rideshare operations (Uber, Lyft) are restricted to **Pick-up Zone B** (Lot K). Follow overhead pedestrian walkway signage from Gate C. 
                        Due to high stadium departure volumes, wait times for rideshare dispatch average 20-30 minutes post-match. Consider taking the Metro Rail for express transfers.
                      </p>
                    </div>
                  </>
                )}

                {/* 6. FOOD & SHOPS */}
                {activeSection === "Food & Shops" && (
                  <>
                    {/* Food Filters */}
                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                      {["All", "🍔 Burgers", "🍕 Pizza", "🌮 Tacos", "🥗 Salads", "🍺 Drinks"].map((filter) => (
                        <button
                          key={filter}
                          onClick={() => setFoodFilter(filter)}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors border ${
                            foodFilter === filter
                              ? "bg-brand-green text-black border-brand-green"
                              : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10 hover:text-white"
                          }`}
                        >
                          {filter}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {mockFoodVenues.map((venue) => (
                        <div key={venue.id} className="glass-card rounded-2xl p-4 border border-white/5 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-[10px] text-gray-400 font-bold uppercase">{venue.type}</span>
                              <span className={`px-2 py-0.5 rounded-full text-[9px] font-semibold ${
                                venue.crowdLevel === "Low" ? "bg-green-500/20 text-green-400" : "bg-yellow-500/20 text-yellow-400"
                              }`}>
                                {venue.crowdLevel} Crowd
                              </span>
                            </div>
                            <h4 className="text-xs font-bold text-white mb-1">{venue.name}</h4>
                            <div className="text-[9px] text-gray-400 flex items-center gap-1">
                              <MapPin className="w-3 h-3" /> {venue.zone}
                            </div>
                            <div className="flex flex-wrap gap-1 mt-2.5">
                              {venue.tags.map((tag) => (
                                <span key={tag} className="text-[9px] px-1.5 py-0.5 bg-white/5 rounded-md text-gray-300">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="flex justify-between items-center text-xs mt-4 pt-2 border-t border-white/5">
                            <div className="text-gray-500">Wait Time</div>
                            <div className="text-brand-green font-bold flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
                              {venue.waitTime}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {/* 7. ACCESSIBILITY SERVICES */}
                {activeSection === "Accessibility" && (
                  <>
                    <div className="glass-card rounded-2xl p-5 border border-white/5">
                      <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                        <Accessibility className="w-4 h-4 text-brand-green" />
                        Special Assistance & Facilities
                      </h3>
                      <div className="space-y-4 text-xs text-gray-300">
                        <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                          <h4 className="font-bold text-white mb-1">Wheelchair Access & Lifts</h4>
                          <p className="text-[10px] text-gray-400 leading-relaxed">Wheelchair platforms are located in Section 112, 115, 204, and 240. Passenger elevators are available at gates 3 and 7.</p>
                        </div>
                        <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                          <h4 className="font-bold text-white mb-1">Sensory Rooms</h4>
                          <p className="text-[10px] text-gray-400 leading-relaxed">A dedicated Sensory Room for guests with sensory sensitivities is located on the level 2 outer concourse near Section 118.</p>
                        </div>
                      </div>
                    </div>

                    <div className="glass-card rounded-2xl p-5 border border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
                      <div>
                        <h3 className="text-sm font-bold text-white">Need Personal Elevator Assistance?</h3>
                        <p className="text-xs text-gray-400 mt-1">Directly notify our accessibility support team to request a wheelchair transfer escort.</p>
                      </div>
                      <button
                        onClick={() => alert("Special assistance request dispatched. Staff is on the way to your location!")}
                        className="px-4 py-2.5 bg-brand-green text-black font-bold text-xs rounded-xl hover:bg-brand-green-light hover:text-black transition-all"
                      >
                        Request Staff Escort
                      </button>
                    </div>
                  </>
                )}

                {/* 8. MATCH INFO */}
                {activeSection === "Match Info" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {mockMatches.map((match) => (
                      <div key={match.id} className="glass-card rounded-2xl p-4 border border-white/5 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-[10px] text-gray-400 font-bold uppercase">{match.date}</span>
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-semibold ${
                              match.status === "live" ? "bg-red-500/20 text-red-400" : "bg-brand-green/20 text-brand-green"
                            }`}>
                              {match.status}
                            </span>
                          </div>
                          <div className="flex items-center justify-between my-3">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">{match.homeFlag}</span>
                              <span className="text-sm font-bold text-white">{match.homeTeam}</span>
                            </div>
                            <span className="text-xs text-gray-500 font-bold">vs</span>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold text-white">{match.awayTeam}</span>
                              <span className="text-2xl">{match.awayFlag}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex justify-between items-center text-xs mt-3 pt-2 border-t border-white/5 text-gray-400">
                          <div>{match.stadium}</div>
                          <div className="text-white font-bold">{match.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* 9. MY TICKETS */}
                {activeSection === "My Tickets" && (
                  <div className="space-y-6 max-w-md mx-auto">
                    <MyTicketCard />
                    {/* Barcode details card */}
                    <div className="glass-card rounded-2xl p-5 border border-white/5 text-center">
                      <div className="bg-white p-3 rounded-lg inline-block mb-3">
                        <div className="flex items-center gap-0.5 h-16 w-48 bg-black">
                          <div className="w-1.5 h-full bg-black" />
                          <div className="w-0.5 h-full bg-white" />
                          <div className="w-1 h-full bg-black" />
                          <div className="w-2 h-full bg-white" />
                          <div className="w-0.5 h-full bg-black" />
                          <div className="w-1 h-full bg-white" />
                          <div className="w-1.5 h-full bg-black" />
                          <div className="w-0.5 h-full bg-white" />
                          <div className="w-2.5 h-full bg-black" />
                          <div className="w-1 h-full bg-white" />
                          <div className="w-1 h-full bg-black" />
                          <div className="w-0.5 h-full bg-white" />
                          <div className="w-2 h-full bg-black" />
                        </div>
                      </div>
                      <div className="text-xs text-white font-semibold">TICKET ID: WC2026-N17-48293</div>
                      <p className="text-[10px] text-gray-500 mt-2">Hold your device close to the turnstile reader to scan automatically.</p>
                    </div>
                  </div>
                )}

                {/* 10. HELP & SUPPORT / AI CHAT */}
                {activeSection === "Help & Support" && (
                  <div className="h-[calc(100vh-8rem)] flex flex-col">
                    <AIChatPanel
                      pendingMessage={pendingChatMsg}
                      onPendingConsumed={() => setPendingChatMsg(undefined)}
                    />
                  </div>
                )}

              </motion.div>
            </AnimatePresence>
          </main>

          {/* Right sidebar – AI chat + ticket + alerts – only shown on main dashboard Overview tab */}
          {activeSection === "Fan Portal" && (
            <aside className="hidden xl:flex flex-col w-[280px] 2xl:w-[300px] flex-shrink-0 border-l border-white/8 overflow-y-auto">
              <div className="flex flex-col gap-3 p-4 flex-1">
                {/* AI Chat */}
                <div className="flex-1 min-h-0 flex flex-col" style={{ minHeight: "360px" }}>
                  <AIChatPanel
                    pendingMessage={pendingChatMsg}
                    onPendingConsumed={() => setPendingChatMsg(undefined)}
                  />
                </div>

                {/* My Ticket */}
                <MyTicketCard />

                {/* Alerts */}
                <AlertsPanel />

                {/* Need Help */}
                <NeedHelpPanel />
              </div>
            </aside>
          )}
        </div>

        {/* Mobile AI Chat + Ticket drawers (shown below content on mobile only for main dashboard view) */}
        {activeSection === "Fan Portal" && (
          <div className="xl:hidden border-t border-white/8">
            <div className="p-4 space-y-4">
              <div style={{ height: "320px" }} className="flex flex-col">
                <AIChatPanel
                  pendingMessage={pendingChatMsg}
                  onPendingConsumed={() => setPendingChatMsg(undefined)}
                />
              </div>
              <MyTicketCard />
              <AlertsPanel />
              <NeedHelpPanel />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
