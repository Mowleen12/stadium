"use client";

import { Bell, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function NotificationBanner() {
  const [visible, setVisible] = useState(true);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="relative rounded-2xl overflow-hidden mt-5"
          style={{
            background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
          }}
        >
          <div className="flex items-center justify-between p-5">
            <div className="flex items-center gap-4">
              {/* Stadium image placeholder */}
              <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 hidden sm:block">
                <div className="w-full h-full bg-gradient-to-br from-brand-green/20 to-blue-500/20 flex items-center justify-center">
                  <span className="text-3xl">🏟️</span>
                </div>
              </div>
              <div>
                <h3 className="text-white font-bold text-base mb-1">Stay Updated, Always!</h3>
                <p className="text-gray-300 text-xs max-w-md">
                  Enable notifications to receive real-time updates on matches, gate changes, and important alerts.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-green text-black text-sm font-bold hover:bg-brand-green-light transition-all shadow-[0_0_20px_rgba(0,200,150,0.4)]">
                <Bell className="w-4 h-4" />
                Enable Notifications
              </button>
              <button
                onClick={() => setVisible(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
