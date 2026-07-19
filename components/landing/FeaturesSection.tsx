"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  MessageSquare, Navigation, Users, Shield, Globe, Map, Zap, Bell, BarChart3, Accessibility
} from "lucide-react";

const features = [
  {
    icon: MessageSquare,
    color: "from-emerald-500/20 to-emerald-600/10",
    iconBg: "bg-emerald-500/20",
    iconColor: "text-emerald-400",
    title: "AI Chat Assistant",
    description:
      "Ask anything in your language. Get real-time answers about gates, seats, food, transport, and more. Powered by OpenAI.",
    tag: "Powered by GPT-4",
  },
  {
    icon: Navigation,
    color: "from-blue-500/20 to-blue-600/10",
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    title: "Smart Navigation",
    description:
      "Turn-by-turn directions inside the stadium. Find your seat, nearest exit, food courts, or medical stations instantly.",
    tag: "Indoor GPS",
  },
  {
    icon: Users,
    color: "from-orange-500/20 to-orange-600/10",
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400",
    title: "Crowd Intelligence",
    description:
      "Real-time heatmaps showing crowd density at every gate and section. Avoid crowds and move smarter.",
    tag: "Live Data",
  },
  {
    icon: Shield,
    color: "from-purple-500/20 to-purple-600/10",
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    title: "Operational Insights",
    description:
      "AI-driven insights for organizers. Manage gates, staff, transport, and incidents from one dashboard.",
    tag: "For Organizers",
  },
  {
    icon: Globe,
    color: "from-teal-500/20 to-teal-600/10",
    iconBg: "bg-teal-500/20",
    iconColor: "text-teal-400",
    title: "Multilingual Support",
    description:
      "Available in 10+ languages including Spanish, French, Arabic, Portuguese, Chinese, and more.",
    tag: "10+ Languages",
  },
  {
    icon: Map,
    color: "from-yellow-500/20 to-yellow-600/10",
    iconBg: "bg-yellow-500/20",
    iconColor: "text-yellow-400",
    title: "Stadium Guide",
    description:
      "Interactive 3D stadium map. Explore sections, amenities, exits, medical points, and accessibility routes.",
    tag: "Interactive Map",
  },
  {
    icon: Zap,
    color: "from-red-500/20 to-red-600/10",
    iconBg: "bg-red-500/20",
    iconColor: "text-red-400",
    title: "Live Alerts",
    description:
      "Push notifications for gate changes, weather updates, crowd warnings, and match events.",
    tag: "Real-time",
  },
  {
    icon: BarChart3,
    color: "from-cyan-500/20 to-cyan-600/10",
    iconBg: "bg-cyan-500/20",
    iconColor: "text-cyan-400",
    title: "Sustainability Analytics",
    description:
      "Track carbon footprint, energy usage, water conservation, and eco-initiatives during the tournament.",
    tag: "Green Goals",
  },
  {
    icon: Accessibility,
    color: "from-pink-500/20 to-pink-600/10",
    iconBg: "bg-pink-500/20",
    iconColor: "text-pink-400",
    title: "Accessibility First",
    description:
      "Dedicated routes, assistance requests, and special accommodations for fans with disabilities.",
    tag: "Inclusive",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function FeaturesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" className="py-24 lg:py-32 bg-[#0A0F1E] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent to-brand-green/30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,200,150,0.04)_0%,transparent_70%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-green/30 bg-brand-green/10 text-brand-green text-sm font-medium mb-4">
            Powerful Features
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
            Everything You Need for{" "}
            <span className="text-brand-green">Match Day</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Stadium brings together AI, real-time data, and smart design to make
            every World Cup experience extraordinary.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className={`relative p-6 rounded-2xl bg-gradient-to-br ${feature.color} border border-white/8 hover:border-white/15 transition-all duration-300 group cursor-pointer hover:transform hover:-translate-y-1`}
            >
              <div className={`inline-flex p-3 rounded-xl ${feature.iconBg} mb-4 group-hover:scale-110 transition-transform duration-200`}>
                <feature.icon className={`w-5 h-5 ${feature.iconColor}`} />
              </div>
              <div className="absolute top-4 right-4">
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/10 text-gray-400">
                  {feature.tag}
                </span>
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
