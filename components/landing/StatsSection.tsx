"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const stats = [
  { value: 48, suffix: "+", label: "Stadiums", sublabel: "Across 3 Countries" },
  { value: 68000, suffix: "+", label: "Fans Per Match", sublabel: "Supported Daily" },
  { value: 10, suffix: "+", label: "Languages", sublabel: "Multilingual Support" },
  { value: 99.9, suffix: "%", label: "Uptime", sublabel: "Real-time Reliability" },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const increment = to / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= to) {
        setCount(to);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, to]);

  return (
    <span ref={ref}>
      {to >= 1000 ? count.toLocaleString() : count}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  return (
    <section className="py-20 bg-brand-green relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.1)_0%,transparent_70%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-black text-white mb-3">
            FIFA World Cup 2026 by the Numbers
          </h2>
          <p className="text-gray-400 text-base">
            Stadium is built for scale — ready for the world&apos;s biggest sporting event.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-6 rounded-2xl bg-black/10 backdrop-blur-sm border border-black/20"
            >
              <div className="text-4xl lg:text-5xl font-black text-white mb-1">
                <Counter to={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-white font-bold text-base mb-0.5">{stat.label}</div>
              <div className="text-gray-400 text-xs">{stat.sublabel}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
