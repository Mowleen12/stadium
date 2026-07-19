"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { Menu, X, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "For Fans", href: "/fan" },
  { label: "For Organizers", href: "/organizer" },
  { label: "Features", href: "/#features" },
  { label: "About Us", href: "/#about" },
];

export function LandingNavbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "glass-dark border-b border-white/10 shadow-2xl"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-9 h-9">
              <div className="absolute inset-0 bg-brand-green rounded-full opacity-20 group-hover:opacity-40 transition-opacity blur-sm" />
              <svg viewBox="0 0 40 40" className="w-9 h-9 relative z-10">
                <circle cx="20" cy="20" r="18" fill="none" stroke="#00C896" strokeWidth="2" />
                <path d="M14 10 L20 6 L26 10 L28 18 L20 22 L12 18 Z" fill="#00C896" opacity="0.8" />
                <path d="M20 22 L26 26 L24 34 L16 34 L14 26 Z" fill="#00C896" opacity="0.6" />
                <circle cx="20" cy="14" r="3" fill="white" />
              </svg>
            </div>
            <div>
              <div className="font-bold text-lg leading-tight">
                <span className="text-white">Stadium</span>
              </div>
              <div className="text-[9px] text-gray-400 leading-tight tracking-widest uppercase">
                AI Powered Stadium Intelligence
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(link.href + "/");
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 border-b-2",
                    isActive
                      ? "text-brand-green border-brand-green hover:text-brand-green-light"
                      : "text-gray-300 hover:text-white hover:bg-white/5 border-transparent"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/fan"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-brand-green text-brand-green text-sm font-semibold hover:bg-brand-green hover:text-black transition-all duration-200 hover:shadow-[0_0_20px_rgba(0,200,150,0.4)]"
            >
              <Sparkles className="w-4 h-4" />
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-gray-300 hover:text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden glass-dark border-t border-white/10"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => {
                const isActive = link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href || pathname.startsWith(link.href + "/");
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "block px-4 py-3 rounded-lg transition-colors",
                      isActive
                        ? "text-brand-green bg-brand-green/10 font-semibold hover:text-brand-green-light"
                        : "text-gray-300 hover:text-white hover:bg-white/5"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-2">
                <Link
                  href="/fan"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full text-center px-5 py-3 rounded-full bg-brand-green text-black text-sm font-bold"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
