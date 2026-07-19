"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section id="about" className="py-24 bg-[#0A0F1E] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,200,150,0.08)_0%,transparent_60%)]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-12 lg:p-16 rounded-3xl glass border border-brand-green/20 shadow-[0_0_80px_rgba(0,200,150,0.1)]"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-green/30 bg-brand-green/10 text-brand-green text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Ready to Explore?
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
            Experience the Future of{" "}
            <span className="text-brand-green">Stadium Intelligence</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Join millions of fans and operators who are transforming how they
            experience FIFA World Cup 2026 with AI-powered insights.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/fan"
              className="group flex items-center gap-3 px-8 py-4 rounded-full bg-brand-green text-white font-bold text-base hover:bg-brand-green-light transition-all duration-200 shadow-[0_0_40px_rgba(0,200,150,0.4)] hover:shadow-[0_0_60px_rgba(0,200,150,0.6)]"
            >
              <Sparkles className="w-5 h-5" />
              Fan Portal
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/organizer"
              className="group flex items-center gap-3 px-8 py-4 rounded-full border border-white/20 text-white font-semibold text-base hover:bg-white/5 transition-all duration-200"
            >
              Organizer Portal
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function LandingFooter() {
  return (
    <footer className="bg-[#070C18] border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="font-bold text-xl">
              <span className="text-white">Stadium</span>
            </div>
            <div className="text-gray-500 text-sm">AI-Powered Stadium Intelligence</div>
          </div>

          <div className="flex items-center gap-6 text-gray-500 text-sm">
            <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
            <span className="hover:text-white transition-colors cursor-pointer">Contact</span>
          </div>

          <div className="text-gray-600 text-sm">
            © 2026 Stadium · FIFA World Cup 2026™
          </div>
        </div>
      </div>
    </footer>
  );
}
