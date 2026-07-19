"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Shield, Search, Bell, Plus, Users, DoorOpen, BadgeCheck, Bus, Leaf,
  BarChart2, Settings, Activity, CheckCircle, Clock, ShieldAlert,
  ArrowUpRight, Send, AlertTriangle, HelpCircle, Thermometer, UserCheck
} from "lucide-react";
import { OrganizerSidebar, MobileOrgSidebar } from "@/components/organizer/OrganizerSidebar";
import { KPICards } from "@/components/organizer/KPICards";
import { CrowdIntelligenceDashboard } from "@/components/organizer/CrowdIntelligenceDashboard";
import { GateManagement } from "@/components/organizer/GateManagement";
import { OrgAlertsPanel } from "@/components/organizer/OrgAlertsPanel";
import { CrowdHeatmap } from "@/components/fan/CrowdHeatmap";
import {
  mockStaffData,
  mockTransportOptions,
  mockSustainabilityData,
  mockGateData,
  mockKPIs
} from "@/lib/mock-data";

export default function OrganizerPortal() {
  const [activeSection, setActiveSection] = useState("Overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [customAlertText, setCustomAlertText] = useState("");
  const [alertsSent, setAlertsSent] = useState<string[]>([]);
  const [selectedGate, setSelectedGate] = useState("Gate 3");
  const [flowRate, setFlowRate] = useState(75);

  // Sync hash to activeSection
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === "#crowd") setActiveSection("Crowd Intelligence");
      else if (hash === "#gates") setActiveSection("Gate Management");
      else if (hash === "#staff") setActiveSection("Staff Management");
      else if (hash === "#transport") setActiveSection("Transportation");
      else if (hash === "#alerts") setActiveSection("Alerts");
      else if (hash === "#sustainability") setActiveSection("Sustainability");
      else if (hash === "#analytics") setActiveSection("Analytics");
      else if (hash === "#settings") setActiveSection("Settings");
      else if (hash === "" || hash === "#") setActiveSection("Overview");
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleSectionChange = (section: string) => {
    setActiveSection(section);
    const map: Record<string, string> = {
      "Overview": "",
      "Crowd Intelligence": "crowd",
      "Gate Management": "gates",
      "Staff Management": "staff",
      "Transportation": "transport",
      "Alerts": "alerts",
      "Sustainability": "sustainability",
      "Analytics": "analytics",
      "Settings": "settings",
    };
    window.location.hash = map[section] || "";
  };

  const handleSendAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customAlertText.trim()) return;
    setAlertsSent([customAlertText, ...alertsSent]);
    setCustomAlertText("");
    alert("Alert broadcasted successfully to all field staff!");
  };

  return (
    <div className="h-screen flex bg-[#0A0F1E] overflow-hidden text-gray-100">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex">
        <OrganizerSidebar activeSection={activeSection} onSectionChange={handleSectionChange} />
      </div>

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-16 border-b border-white/8 flex items-center justify-between px-4 lg:px-6 bg-[#0D1525]/50 backdrop-blur-md z-10 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="lg:hidden flex items-center">
              <MobileOrgSidebar activeSection={activeSection} onSectionChange={handleSectionChange} />
            </div>
            <h1 className="text-base font-bold text-white tracking-wide hidden sm:block">
              {activeSection}
            </h1>
          </div>

          {/* Search and Quick Controls */}
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search staff, gates, transport..."
                className="block w-60 pl-9 pr-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-brand-green focus:border-brand-green text-white transition-all"
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-green/10 border border-brand-green/20 text-[10px] font-semibold text-brand-green uppercase tracking-wider">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-green live-indicator" />
                Operations Live
              </span>
              <span className="text-[10px] text-gray-400 hidden xl:inline">
                MetLife Stadium
              </span>
            </div>
          </div>
        </header>

        {/* Content Body */}
        <div className="flex-1 flex overflow-hidden">
          {/* Scrollable Main Area */}
          <main className="flex-1 overflow-y-auto p-4 lg:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="space-y-6"
              >
                
                {/* 1. OVERVIEW VIEW */}
                {activeSection === "Overview" && (
                  <>
                    <KPICards />
                    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                      <div className="xl:col-span-8 space-y-6">
                        <CrowdIntelligenceDashboard />
                        <GateManagement />
                      </div>
                      <div className="xl:col-span-4">
                        <OrgAlertsPanel />
                      </div>
                    </div>
                  </>
                )}

                {/* 2. CROWD INTELLIGENCE VIEW */}
                {activeSection === "Crowd Intelligence" && (
                  <>
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                      <CrowdHeatmap />
                      <CrowdIntelligenceDashboard />
                    </div>

                    {/* Density Details Card */}
                    <div className="glass-card rounded-2xl p-5">
                      <h3 className="text-sm font-bold text-white mb-3">Live Crowd Density Breakdown</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                          <div className="text-xs text-red-400 font-semibold mb-1">Gate 1 & 3</div>
                          <div className="text-2xl font-bold text-white">85% - 90%</div>
                          <p className="text-[10px] text-gray-400 mt-1">High congestion. Auxiliary staff deployed.</p>
                        </div>
                        <div className="p-3 bg-orange-500/10 border border-orange-500/20 rounded-xl">
                          <div className="text-xs text-orange-400 font-semibold mb-1">North & South Stands</div>
                          <div className="text-2xl font-bold text-white">62% - 85%</div>
                          <p className="text-[10px] text-gray-400 mt-1">High attendance flow in upper tier stairs.</p>
                        </div>
                        <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
                          <div className="text-xs text-yellow-400 font-semibold mb-1">Concessions East</div>
                          <div className="text-2xl font-bold text-white">55%</div>
                          <p className="text-[10px] text-gray-400 mt-1">Steady queue lines. 8 min avg wait time.</p>
                        </div>
                        <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-xl">
                          <div className="text-xs text-green-400 font-semibold mb-1">Gate 5 & 7</div>
                          <div className="text-2xl font-bold text-white">18% - 20%</div>
                          <p className="text-[10px] text-gray-400 mt-1">Clear throughput. Recommended redirects.</p>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {/* 3. GATE MANAGEMENT VIEW */}
                {activeSection === "Gate Management" && (
                  <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                    <div className="xl:col-span-8">
                      <GateManagement />
                    </div>
                    <div className="xl:col-span-4 space-y-6">
                      {/* Gate Flow Control Panel */}
                      <div className="glass-card rounded-2xl p-5">
                        <h3 className="text-sm font-bold text-white mb-3">Live Flow Control</h3>
                        <div className="space-y-4">
                          <div>
                            <label className="text-[10px] text-gray-400 block mb-1">Select Target Gate</label>
                            <select
                              value={selectedGate}
                              onChange={(e) => setSelectedGate(e.target.value)}
                              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-brand-green"
                            >
                              {mockGateData.map(g => (
                                <option key={g.gate} value={g.gate} className="bg-[#0D1525]">{g.gate} (Queued: {g.queued})</option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <div className="flex justify-between items-center text-[10px] mb-1">
                              <span className="text-gray-400">Target Throughput Capacity</span>
                              <span className="text-brand-green font-bold">{flowRate} pax/min</span>
                            </div>
                            <input
                              type="range"
                              min="20"
                              max="150"
                              value={flowRate}
                              onChange={(e) => setFlowRate(Number(e.target.value))}
                              className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-green"
                            />
                          </div>
                          <div className="pt-2">
                            <button
                              onClick={() => alert(`Operational flow rate optimized for ${selectedGate}!`)}
                              className="w-full py-2 bg-brand-green text-black text-xs font-bold rounded-xl hover:bg-brand-green-light hover:text-black transition-all flex items-center justify-center gap-1.5"
                            >
                              <Activity className="w-3.5 h-3.5" />
                              Optimize Gate Flow
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Quick Actions */}
                      <div className="glass-card rounded-2xl p-5">
                        <h3 className="text-sm font-bold text-white mb-3">Quick Actions</h3>
                        <div className="space-y-2">
                          <button
                            onClick={() => alert("Broadcast sent: Diverting transit routes to North Parking Lots.")}
                            className="w-full text-left p-2.5 rounded-xl bg-white/5 hover:bg-white/8 transition-colors text-xs text-gray-200 hover:text-white border border-white/5 hover:border-white/10 flex items-center justify-between group"
                          >
                            <span>Redirect Transit to Gate 5</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-brand-green" />
                          </button>
                          <button
                            onClick={() => alert("SMS broadcast dispatched to ticket holders in Section 112.")}
                            className="w-full text-left p-2.5 rounded-xl bg-white/5 hover:bg-white/8 transition-colors text-xs text-gray-200 hover:text-white border border-white/5 hover:border-white/10 flex items-center justify-between group"
                          >
                            <span>Broadcast Gate 3 Crowding SMS</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-brand-green" />
                          </button>
                          <button
                            onClick={() => alert("Auxiliary lanes opened at Gate 6 & 8.")}
                            className="w-full text-left p-2.5 rounded-xl bg-white/5 hover:bg-white/8 transition-colors text-xs text-gray-200 hover:text-white border border-white/5 hover:border-white/10 flex items-center justify-between group"
                          >
                            <span>Open Auxiliary Lanes</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-brand-green" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. STAFF MANAGEMENT VIEW */}
                {activeSection === "Staff Management" && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                      {mockStaffData.map((staff) => (
                        <div key={staff.role} className="glass-card rounded-2xl p-4 border border-white/5">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-[10px] text-gray-400 font-bold uppercase">{staff.role}</span>
                            <span className="px-1.5 py-0.5 rounded-full bg-brand-green/10 text-brand-green text-[9px] font-bold">
                              {Math.round((staff.active / staff.total) * 100)}% active
                            </span>
                          </div>
                          <div className="text-2xl font-bold text-white mb-1">{staff.active}</div>
                          <div className="text-[9px] text-gray-500">
                            {staff.onBreak} on break / {staff.total} total
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                      {/* Active Deployment List */}
                      <div className="xl:col-span-2 glass-card rounded-2xl p-5">
                        <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                          <UserCheck className="w-4 h-4 text-brand-green" />
                          Live Deployment Status
                        </h3>
                        <div className="space-y-3">
                          {[
                            { name: "John Doe (Security Team A Lead)", sector: "Gate 3", status: "Resolving incident", time: "10:24 AM" },
                            { name: "Sarah Miller (Medical Team B)", sector: "First Aid Bay 2", status: "On standby", time: "10:18 AM" },
                            { name: "Carlos Vance (Crowd Coordinator)", sector: "Concourse North", status: "Diverting crowd lines", time: "10:12 AM" },
                            { name: "Emma Wright (Volunteer Lead)", sector: "Level 1 Concessions", status: "Translating language support", time: "10:05 AM" }
                          ].map((item, i) => (
                            <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/8 transition-colors text-xs">
                              <div>
                                <div className="font-semibold text-white">{item.name}</div>
                                <div className="text-[9px] text-gray-400 mt-0.5">Assigned to: {item.sector}</div>
                              </div>
                              <div className="text-right">
                                <span className="px-2 py-0.5 rounded-full bg-brand-green/10 text-brand-green text-[9px] font-semibold">
                                  {item.status}
                                </span>
                                <div className="text-[9px] text-gray-500 mt-1">Updated {item.time}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Dispatch Staff Card */}
                      <div className="glass-card rounded-2xl p-5 flex flex-col justify-between">
                        <div>
                          <h3 className="text-sm font-bold text-white mb-4">Direct Dispatch Form</h3>
                          <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); alert("Field staff dispatched!"); }}>
                            <div>
                              <label className="text-[10px] text-gray-400 block mb-1">Staff Unit</label>
                              <select className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white">
                                <option className="bg-[#0D1525]">Security Patrol B</option>
                                <option className="bg-[#0D1525]">Medical Responder Unit 3</option>
                                <option className="bg-[#0D1525]">Volunteer Support Group C</option>
                              </select>
                            </div>
                            <div>
                              <label className="text-[10px] text-gray-400 block mb-1">Target Sector</label>
                              <select className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white">
                                <option className="bg-[#0D1525]">Gate 3 Overcrowd</option>
                                <option className="bg-[#0D1525]">West Plaza Ticketing</option>
                                <option className="bg-[#0D1525]">Concourse East Escalators</option>
                              </select>
                            </div>
                            <button
                              type="submit"
                              className="w-full mt-2 py-2 bg-brand-green text-black text-xs font-bold rounded-xl hover:bg-brand-green-light hover:text-black transition-colors flex items-center justify-center gap-1.5"
                            >
                              <Send className="w-3.5 h-3.5" />
                              Dispatch Team
                            </button>
                          </form>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {/* 5. TRANSPORTATION VIEW */}
                {activeSection === "Transportation" && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                      {mockTransportOptions.map((opt) => (
                        <div key={opt.id} className="glass-card rounded-2xl p-4 border border-white/5">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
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
                              Next: {opt.nextDeparture}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="glass-card rounded-2xl p-5 border border-white/5">
                      <h3 className="text-sm font-bold text-white mb-3">Transit Operations Center</h3>
                      <div className="p-4 bg-white/5 border border-white/8 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
                        <div>
                          <h4 className="font-semibold text-white">Shuttle Bus Route 3 Congestion Warning</h4>
                          <p className="text-[10px] text-gray-400 mt-1">Route 3 has high dwell time due to pedestrian traffic at Gate 3. Adjusting shuttle frequencies.</p>
                        </div>
                        <button
                          onClick={() => alert("Alternate Route 3B deployed. Bypass signs activated.")}
                          className="px-4 py-2 bg-brand-green text-black font-bold text-xs rounded-xl hover:bg-brand-green-light hover:text-black transition-all flex-shrink-0"
                        >
                          Bypass Route 3B
                        </button>
                      </div>
                    </div>
                  </>
                )}

                {/* 6. ALERTS BROADCAST VIEW */}
                {activeSection === "Alerts" && (
                  <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                    <div className="xl:col-span-7">
                      <OrgAlertsPanel />
                    </div>
                    <div className="xl:col-span-5 space-y-6">
                      <div className="glass-card rounded-2xl p-5 border border-white/5">
                        <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                          <Bell className="w-4 h-4 text-brand-green" />
                          Broadcast New Operational Directive
                        </h3>
                        <p className="text-xs text-gray-400 mb-4">Send instant push notifications and smart HUD alerts to field agents, volunteers, and security patrols.</p>
                        <form onSubmit={handleSendAlert} className="space-y-4">
                          <div>
                            <label className="text-[10px] text-gray-400 block mb-1">Directive Details</label>
                            <textarea
                              rows={3}
                              value={customAlertText}
                              onChange={(e) => setCustomAlertText(e.target.value)}
                              placeholder="e.g. Redirect crowd line G3 queue towards Gate 5 auxiliary turnstiles..."
                              className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-brand-green placeholder-gray-500"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] text-gray-400 block mb-1">Directive Severity</label>
                            <div className="grid grid-cols-3 gap-2">
                              <button type="button" className="py-2 text-[10px] font-bold rounded-lg border border-red-500/30 bg-red-500/10 text-red-400">Critical</button>
                              <button type="button" className="py-2 text-[10px] font-bold rounded-lg border border-orange-500/30 bg-orange-500/10 text-orange-400">High</button>
                              <button type="button" className="py-2 text-[10px] font-bold rounded-lg border border-blue-500/30 bg-blue-500/10 text-blue-400">Info</button>
                            </div>
                          </div>
                          <button
                            type="submit"
                            className="w-full py-2.5 bg-brand-green text-black font-bold text-xs rounded-xl hover:bg-brand-green-light hover:text-black transition-all flex items-center justify-center gap-1.5"
                          >
                            <Send className="w-3.5 h-3.5" />
                            Broadcast Directive
                          </button>
                        </form>
                      </div>

                      {alertsSent.length > 0 && (
                        <div className="glass-card rounded-2xl p-5 border border-white/5">
                          <h3 className="text-sm font-bold text-white mb-3">Broadcast History</h3>
                          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                            {alertsSent.map((text, i) => (
                              <div key={i} className="p-3 bg-white/5 rounded-xl border border-white/5 text-[11px] text-gray-300">
                                <div className="flex justify-between items-center mb-1 text-[9px] text-gray-500">
                                  <span>Just now</span>
                                  <span className="text-brand-green">Active</span>
                                </div>
                                {text}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 7. SUSTAINABILITY VIEW */}
                {activeSection === "Sustainability" && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {mockSustainabilityData.map((data) => (
                        <div key={data.month} className="glass-card rounded-2xl p-4 border border-white/5 flex flex-col justify-between">
                          <div className="text-[10px] text-gray-400 font-bold uppercase">Record for {data.month}</div>
                          <div className="my-3 space-y-1">
                            <div className="text-xl font-black text-brand-green">{data.carbonSaved} Tons</div>
                            <div className="text-xs text-gray-300">CO₂ emissions prevented</div>
                          </div>
                          <div className="text-[9px] text-gray-500 pt-2 border-t border-white/5 space-y-1">
                            <div>Water Saved: {data.waterSaved} kL</div>
                            <div>Renewable Energy: {data.renewableEnergy}%</div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="glass-card rounded-2xl p-5 border border-white/5">
                      <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                        <Leaf className="w-4 h-4 text-brand-green" />
                        Green Stadium Program Insights
                      </h3>
                      <div className="text-xs text-gray-300 leading-relaxed space-y-3">
                        <p>During the FIFA World Cup 2026, Stadium coordinates smart venue automation systems to drastically minimize power draw and resources overflow:</p>
                        <ul className="list-disc pl-5 space-y-1 text-gray-400">
                          <li>Optimizes HVAC systems based on crowd zone heat maps.</li>
                          <li>Calculates rain water harvesting allocations automatically for facilities.</li>
                          <li>Encourages zero-emission travel paths for fans by showing live transit times.</li>
                        </ul>
                      </div>
                    </div>
                  </>
                )}

                {/* 8. ANALYTICS VIEW */}
                {activeSection === "Analytics" && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="glass-card rounded-2xl p-5 border border-white/5">
                      <h3 className="text-sm font-bold text-white mb-4">Operations Metrics</h3>
                      <div className="space-y-3">
                        {[
                          { label: "Ticket Validation Speed", val: "220 ticket scans/min" },
                          { label: "Peak Congestion Time", val: "7:15 PM - 7:45 PM" },
                          { label: "Transit Shuttle utilization", val: "88% Load Factor" },
                          { label: "Average Incident Resolution Time", val: "3m 45s" }
                        ].map((item, i) => (
                          <div key={i} className="flex justify-between items-center text-xs p-2 rounded-lg hover:bg-white/5 group transition-colors">
                            <span className="text-gray-400 group-hover:text-white transition-colors">{item.label}</span>
                            <span className="text-brand-green font-semibold">{item.val}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="glass-card rounded-2xl p-5 border border-white/5">
                      <h3 className="text-sm font-bold text-white mb-4">Live Incident Stats</h3>
                      <div className="space-y-3">
                        {[
                          { role: "Total Incidents Reported", count: 18, color: "text-white" },
                          { role: "Resolved Incidents", count: 15, color: "text-brand-green" },
                          { role: "Active Alerts", count: 3, color: "text-red-400" },
                          { role: "Assigned Responders", count: "100%", color: "text-blue-400" }
                        ].map((item, i) => (
                          <div key={i} className="flex justify-between items-center text-xs p-2 rounded-lg hover:bg-white/5 group transition-colors">
                            <span className="text-gray-400 group-hover:text-white transition-colors">{item.role}</span>
                            <span className={`${item.color} font-bold`}>{item.count}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 9. SETTINGS VIEW */}
                {activeSection === "Settings" && (
                  <div className="glass-card rounded-2xl p-5 max-w-xl border border-white/5">
                    <h3 className="text-sm font-bold text-white mb-4">Operations Configuration Settings</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center py-2.5 border-b border-white/5">
                        <div>
                          <h4 className="text-xs font-semibold text-white">AI Incident Auto-Assignment</h4>
                          <p className="text-[10px] text-gray-500">Automatically assign alerts to the nearest security unit</p>
                        </div>
                        <input type="checkbox" defaultChecked className="accent-brand-green cursor-pointer" />
                      </div>
                      <div className="flex justify-between items-center py-2.5 border-b border-white/5">
                        <div>
                          <h4 className="text-xs font-semibold text-white">Crowd Density Warning Limit</h4>
                          <p className="text-[10px] text-gray-500">Alert operations when crowd zone reaches 80% capacity</p>
                        </div>
                        <span className="text-xs text-brand-green font-bold">80%</span>
                      </div>
                      <div className="flex justify-between items-center py-2.5">
                        <div>
                          <h4 className="text-xs font-semibold text-white">Emergency Broadcast HUD System</h4>
                          <p className="text-[10px] text-gray-500">Overlay vital alert symbols on staff visual HUDs</p>
                        </div>
                        <input type="checkbox" defaultChecked className="accent-brand-green cursor-pointer" />
                      </div>
                    </div>
                  </div>
                )}
                
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
}
