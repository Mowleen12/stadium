"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, Play, Users, Navigation, Shield, Globe, MessageSquare } from "lucide-react";

const features = [
  { icon: MessageSquare, label: "AI Assistant", desc: "Get instant answers and smart recommendations." },
  { icon: Navigation, label: "Smart Navigation", desc: "Find the fastest routes inside the stadium." },
  { icon: Users, label: "Crowd Intelligence", desc: "Real-time crowd insights for safer movement." },
  { icon: Shield, label: "Operational Insights", desc: "AI-powered decisions for seamless operations." },
  { icon: Globe, label: "Multilingual Support", desc: "Seamless assistance in 10+ languages." },
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-[#0A0F1E]">
      {/* Stadium background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1920&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0F1E]/60 via-transparent to-[#0A0F1E]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0F1E]/80 via-transparent to-[#0A0F1E]/40" />
        {/* Dashed circle overlay */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-dashed border-brand-green/20 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-brand-green/10 rounded-full" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-8">
        <div className="flex flex-col items-start justify-start gap-12 w-full">
          {/* Left: Text */}
          <div className="w-full flex flex-col items-start text-left z-10 relative">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-green/30 bg-brand-green/10 text-brand-green text-sm font-medium mb-8"
            >
              <Sparkles className="w-4 h-4" />
              FIFA WORLD CUP 2026™
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl lg:text-7xl font-black leading-[1.1] mb-6 tracking-tight text-left w-full"
            >
              <span className="text-white">One </span>
              <span className="text-brand-green">AI. </span>
              <span className="text-white">Every </span>
              <span className="text-brand-green">Fan. </span>
              <span className="text-white">Every </span>
              <span className="text-brand-green">Match. </span>
              <span className="text-white">Every </span>
              <span className="text-brand-green">Decision.</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 text-base lg:text-lg leading-relaxed mb-10 max-w-3xl text-left w-full"
            >
              Stadium is the GenAI-powered platform that transforms stadium
              operations and elevates the experience for fans, volunteers, and
              organizers during FIFA World Cup 2026.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center justify-start gap-4 w-full"
            >
              <Link
                href="/fan"
                className="flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-green text-white font-bold text-sm hover:bg-brand-green-light transition-all duration-200 shadow-[0_0_30px_rgba(0,200,150,0.4)] hover:shadow-[0_0_40px_rgba(0,200,150,0.6)]"
              >
                <Sparkles className="w-5 h-5" />
                Explore Live Dashboard
              </Link>
            </motion.div>
          </div>


        </div>

        {/* FIFA Stamp */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="hidden lg:flex absolute top-1/2 left-1/2 -translate-x-8 items-center justify-center"
        >
          <div className="text-center">
            <div className="text-white/60 text-xs font-bold tracking-widest">FIFA WORLD CUP 2026™</div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Feature Bar */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="relative z-10 bg-[#111827]/90 border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-0 divide-x divide-white/10">
            {features.map((feature, i) => (
              <div key={feature.label} className="flex items-start gap-3 p-5 lg:p-6 hover:bg-white/5 transition-colors">
                <div className="p-2 rounded-lg bg-brand-green/10 mt-0.5 flex-shrink-0">
                  <feature.icon className="w-4 h-4 text-brand-green" />
                </div>
                <div>
                  <div className="font-semibold text-white text-sm mb-0.5">{feature.label}</div>
                  <div className="text-gray-400 text-xs leading-relaxed">{feature.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
