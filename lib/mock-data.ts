// Mock data for StadiumGPT – FIFA World Cup 2026

export const mockUser = {
  name: "Alex",
  fanId: "27894",
  avatar: null,
  stadium: "MetLife Stadium",
  location: "New Jersey, USA",
  language: "EN",
};

export const mockWeather = {
  temp: "24°C",
  condition: "Sunny",
  icon: "sunny",
};

export const mockTicket = {
  matchNumber: 17,
  homeTeam: "Brazil",
  awayTeam: "France",
  homeFlag: "🇧🇷",
  awayFlag: "🇫🇷",
  date: "Jun 21, 2026",
  time: "8:00 PM",
  stadium: "MetLife Stadium",
  section: "Sec 112",
  row: "Row 18",
  seat: "Seat 15",
};

export const mockMatches = [
  {
    id: 1,
    homeTeam: "Brazil",
    awayTeam: "France",
    homeFlag: "🇧🇷",
    awayFlag: "🇫🇷",
    homeCode: "BRA",
    awayCode: "FRA",
    date: "Today",
    time: "8:00 PM",
    stadium: "MetLife Stadium",
    status: "upcoming",
  },
  {
    id: 2,
    homeTeam: "Argentina",
    awayTeam: "Mexico",
    homeFlag: "🇦🇷",
    awayFlag: "🇲🇽",
    homeCode: "ARG",
    awayCode: "MEX",
    date: "Tomorrow",
    time: "6:00 PM",
    stadium: "MetLife Stadium",
    status: "upcoming",
  },
  {
    id: 3,
    homeTeam: "Germany",
    awayTeam: "Spain",
    homeFlag: "🇩🇪",
    awayFlag: "🇪🇸",
    homeCode: "GER",
    awayCode: "ESP",
    date: "Jul 18, 2026",
    time: "4:00 PM",
    stadium: "SoFi Stadium",
    status: "upcoming",
  },
];

export const mockAlerts = [
  {
    id: 1,
    type: "warning",
    title: "High crowd expected at Gate 3",
    message: "Consider using Gate 5 or Gate 7.",
    time: "10:20 AM",
  },
  {
    id: 2,
    type: "info",
    title: "Weather Update",
    message: "Sunny with 24°C. Stay hydrated!",
    time: "09:45 AM",
  },
  {
    id: 3,
    type: "success",
    title: "Your section is open",
    message: "Section 112 gates are now open.",
    time: "09:30 AM",
  },
];

export const mockChatMessages = [
  {
    id: 1,
    role: "assistant" as const,
    content: "Hi Alex! 👋\nI'm your AI assistant.\nHow can I help you today?",
    time: "10:30 AM",
  },
];

export const mockSuggestedPrompts = [
  "How do I reach my seat?",
  "Which gate is less crowded?",
  "Nearest food options",
  "When does the match start?",
];

export const mockCrowdZones = [
  { zone: "North Stand", density: 85, level: "Very High", color: "#ef4444" },
  { zone: "South Stand", density: 62, level: "High", color: "#f97316" },
  { zone: "East Stand", density: 45, level: "Moderate", color: "#eab308" },
  { zone: "West Stand", density: 28, level: "Low", color: "#22c55e" },
  { zone: "Gate 1", density: 90, level: "Very High", color: "#ef4444" },
  { zone: "Gate 2", density: 55, level: "Moderate", color: "#eab308" },
  { zone: "Gate 3", density: 78, level: "High", color: "#f97316" },
  { zone: "Gate 4", density: 35, level: "Low", color: "#22c55e" },
  { zone: "Gate 5", density: 20, level: "Low", color: "#22c55e" },
  { zone: "Gate 6", density: 66, level: "High", color: "#f97316" },
  { zone: "Gate 7", density: 18, level: "Low", color: "#22c55e" },
  { zone: "Gate 8", density: 70, level: "High", color: "#f97316" },
];

export const mockTransportOptions = [
  {
    id: 1,
    type: "Shuttle Bus",
    icon: "bus",
    nextDeparture: "5 min",
    capacity: "45/60",
    route: "Stadium → Downtown",
    status: "On Time",
  },
  {
    id: 2,
    type: "Metro Rail",
    icon: "train",
    nextDeparture: "12 min",
    capacity: "220/300",
    route: "Line A – Meadowlands",
    status: "On Time",
  },
  {
    id: 3,
    type: "Taxi / Rideshare",
    icon: "car",
    nextDeparture: "Now",
    capacity: "Available",
    route: "Pick-up Zone B",
    status: "Active",
  },
  {
    id: 4,
    type: "Parking",
    icon: "parking",
    nextDeparture: "–",
    capacity: "320 spots",
    route: "Lot C, D, E",
    status: "Available",
  },
];

export const mockFoodVenues = [
  {
    id: 1,
    name: "FIFA Fan Feast",
    type: "Food Court",
    zone: "Level 2 – East",
    waitTime: "8 min",
    crowdLevel: "Moderate",
    openUntil: "11:00 PM",
    tags: ["🍔 Burgers", "🍕 Pizza", "🌮 Tacos"],
  },
  {
    id: 2,
    name: "Goal! Grill",
    type: "Restaurant",
    zone: "Level 1 – West",
    waitTime: "3 min",
    crowdLevel: "Low",
    openUntil: "10:30 PM",
    tags: ["🥩 BBQ", "🥗 Salads", "🍺 Drinks"],
  },
  {
    id: 3,
    name: "Stadium Snacks",
    type: "Kiosk",
    zone: "Level 3 – North",
    waitTime: "2 min",
    crowdLevel: "Low",
    openUntil: "10:00 PM",
    tags: ["🍿 Popcorn", "🥤 Drinks", "🍦 Ice Cream"],
  },
];

// Organizer / Operational data
export const mockKPIs = [
  {
    label: "Total Attendance",
    value: "68,412",
    change: "+2.4%",
    trend: "up",
    icon: "users",
    color: "green",
  },
  {
    label: "Active Gates",
    value: "8 / 12",
    change: "4 Closed",
    trend: "neutral",
    icon: "gate",
    color: "blue",
  },
  {
    label: "Crowd Density",
    value: "78%",
    change: "High Alert",
    trend: "up",
    icon: "heatmap",
    color: "orange",
  },
  {
    label: "Incidents",
    value: "3",
    change: "-1 from last",
    trend: "down",
    icon: "alert",
    color: "red",
  },
  {
    label: "Staff On Duty",
    value: "1,240",
    change: "98% Active",
    trend: "up",
    icon: "staff",
    color: "purple",
  },
  {
    label: "CO₂ Saved",
    value: "4.2t",
    change: "+12% vs avg",
    trend: "up",
    icon: "leaf",
    color: "green",
  },
];

export const mockCrowdTimeline = [
  { time: "12:00", attendance: 5200, capacity: 68000 },
  { time: "13:00", attendance: 12400, capacity: 68000 },
  { time: "14:00", attendance: 24800, capacity: 68000 },
  { time: "15:00", attendance: 38600, capacity: 68000 },
  { time: "16:00", attendance: 52000, capacity: 68000 },
  { time: "17:00", attendance: 61200, capacity: 68000 },
  { time: "18:00", attendance: 65800, capacity: 68000 },
  { time: "19:00", attendance: 68412, capacity: 68000 },
  { time: "20:00", attendance: 67900, capacity: 68000 },
];

export const mockGateData = [
  { gate: "Gate 1", throughput: 890, queued: 340, status: "High", waitMin: 8 },
  { gate: "Gate 2", throughput: 650, queued: 120, status: "Medium", waitMin: 4 },
  { gate: "Gate 3", throughput: 1100, queued: 580, status: "Critical", waitMin: 14 },
  { gate: "Gate 4", throughput: 420, queued: 80, status: "Low", waitMin: 2 },
  { gate: "Gate 5", throughput: 380, queued: 60, status: "Low", waitMin: 2 },
  { gate: "Gate 6", throughput: 720, queued: 200, status: "Medium", waitMin: 5 },
  { gate: "Gate 7", throughput: 290, queued: 40, status: "Low", waitMin: 1 },
  { gate: "Gate 8", throughput: 810, queued: 280, status: "High", waitMin: 7 },
];

export const mockSustainabilityData = [
  { month: "Jun", carbonSaved: 2.1, waterSaved: 480, renewableEnergy: 62 },
  { month: "Jul", carbonSaved: 4.2, waterSaved: 920, renewableEnergy: 74 },
  { month: "Aug", carbonSaved: 3.8, waterSaved: 840, renewableEnergy: 70 },
  { month: "Sep", carbonSaved: 5.1, waterSaved: 1100, renewableEnergy: 82 },
];

export const mockOrgAlerts = [
  {
    id: 1,
    severity: "critical",
    title: "Gate 3 Critical Overcrowding",
    message: "Queue exceeds 500 people. Redirect to Gate 5 & 7 immediately.",
    time: "10:20 AM",
    assignedTo: "Security Team A",
    status: "active",
  },
  {
    id: 2,
    severity: "high",
    title: "Medical Station B – Low Supplies",
    message: "Hydration kits running low. Resupply needed within 30 min.",
    time: "10:05 AM",
    assignedTo: "Medical Team",
    status: "active",
  },
  {
    id: 3,
    severity: "medium",
    title: "Shuttle Bus Delay – Route 3",
    message: "15-min delay due to traffic. Inform waiting fans.",
    time: "09:52 AM",
    assignedTo: "Transport Coordinator",
    status: "acknowledged",
  },
  {
    id: 4,
    severity: "low",
    title: "Food Kiosk K7 Low Stock",
    message: "Beverages running low at Kiosk K7 near Gate 4.",
    time: "09:30 AM",
    assignedTo: "Concessions Team",
    status: "resolved",
  },
];

export const mockStaffData = [
  { role: "Security", total: 480, active: 472, onBreak: 8 },
  { role: "Medical", total: 120, active: 118, onBreak: 2 },
  { role: "Volunteers", total: 340, active: 325, onBreak: 15 },
  { role: "Concessions", total: 180, active: 176, onBreak: 4 },
  { role: "Transport", total: 120, active: 119, onBreak: 1 },
];

export const languages = [
  { code: "EN", name: "English" },
  { code: "ES", name: "Español" },
  { code: "FR", name: "Français" },
  { code: "PT", name: "Português" },
  { code: "AR", name: "العربية" },
  { code: "ZH", name: "中文" },
  { code: "DE", name: "Deutsch" },
  { code: "JA", name: "日本語" },
  { code: "KO", name: "한국어" },
  { code: "HI", name: "हिन्दी" },
];

export const navItems = [
  { label: "Fan Portal", href: "/fan", icon: "home" },
  { label: "Live Overview", href: "/fan/live", icon: "activity" },
  { label: "Stadium Guide", href: "/fan/guide", icon: "map" },
  { label: "Navigation", href: "/fan/navigation", icon: "navigation" },
  { label: "Transport", href: "/fan/transport", icon: "bus" },
  { label: "Food & Shops", href: "/fan/food", icon: "utensils" },
  { label: "Accessibility", href: "/fan/accessibility", icon: "wheelchair" },
  { label: "Match Info", href: "/fan/matches", icon: "calendar" },
  { label: "My Tickets", href: "/fan/tickets", icon: "ticket" },
  { label: "Help & Support", href: "/fan/help", icon: "help-circle" },
];

export const organizerNavItems = [
  { label: "Overview", href: "/organizer", icon: "layout-dashboard" },
  { label: "Crowd Intelligence", href: "/organizer/crowd", icon: "users" },
  { label: "Gate Management", href: "/organizer/gates", icon: "door-open" },
  { label: "Staff Management", href: "/organizer/staff", icon: "badge" },
  { label: "Transportation", href: "/organizer/transport", icon: "bus" },
  { label: "Alerts", href: "/organizer/alerts", icon: "bell" },
  { label: "Sustainability", href: "/organizer/sustainability", icon: "leaf" },
  { label: "Analytics", href: "/organizer/analytics", icon: "bar-chart-2" },
  { label: "Settings", href: "/organizer/settings", icon: "settings" },
];
