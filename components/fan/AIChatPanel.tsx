"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, User, Sparkles } from "lucide-react";
import { mockChatMessages, mockSuggestedPrompts } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface Message {
  id: number;
  role: "assistant" | "user";
  content: string;
  time: string;
}

const mockResponses: Record<string, string> = {
  "How do I reach my seat?": "Your seat is at Section 112, Row 18, Seat 15. From Gate 7, take the escalator up to Level 2, turn right, and follow signs for Sections 110-115. It's about a 3-minute walk. 🪑",
  "Which gate is less crowded?": "Right now, Gate 5 (15 min wait) and Gate 7 (8 min wait) are the least crowded. Gate 3 is very busy with a 14-minute queue. I recommend Gate 7 for faster entry! 🚦",
  "Nearest food options": "The nearest food options to your section are:\n• Goal! Grill (Level 1 West) – 3 min walk, Low crowd\n• Stadium Snacks (Level 3 North) – 2 min walk, Low crowd\n• FIFA Fan Feast (Level 2 East) – 5 min walk, Moderate crowd 🍔",
  "When does the match start?": "Brazil vs France (Match 17) starts at **8:00 PM** today at MetLife Stadium. Gates open at 6:00 PM. The pre-match show begins at 7:30 PM. ⚽🎉",
  "Find My Seat": "Your assigned seat is:\n• **Section**: 112\n• **Row**: 18\n• **Seat**: 15\n\nFrom your current position, head to Gate 7, take the escalator to Level 2, and follow the signs. Walk time: ~3 minutes. 🪑",
  "Nearest Washroom": "The nearest washroom is on Level 2, about **1 minute away** near Section 108. There's also one at Level 3 near Section 115. Current wait time: ~2 minutes. 🚻",
  "Best Food Nearby": "Best options near you right now:\n1. 🍕 **Goal! Grill** – Low crowd, 3 min walk\n2. 🍦 **Stadium Snacks** – Low crowd, 2 min walk\n3. 🍔 **FIFA Fan Feast** – Moderate, 5 min walk\n\nRecommendation: Stadium Snacks for fast service!",
  "Gate Crowd Status": "Current gate crowd levels:\n🟢 Gate 7: Low (8 min)\n🟡 Gate 2: Medium (4 min)\n🟠 Gate 6: High (5 min)\n🔴 Gate 3: Critical (14 min)\n\nBest entrance: **Gate 7** 👍",
  "Transport Options": "Transport options from MetLife Stadium:\n🚌 **Shuttle Bus** – Route 3, every 15 min (next in 5 min)\n🚇 **Metro Rail** – Line A Meadowlands, next in 12 min\n🚗 **Rideshare** – Pick-up Zone B, cars available now\n🅿️ **Parking** – Lot C/D/E, 320 spots available 🚌",
};

function getTime(): string {
  return new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });
}

interface AIChatPanelProps {
  pendingMessage?: string;
  onPendingConsumed?: () => void;
}

export function AIChatPanel({ pendingMessage, onPendingConsumed }: AIChatPanelProps) {
  const [messages, setMessages] = useState<Message[]>(mockChatMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Consume pending message from hero search
  useEffect(() => {
    if (pendingMessage) {
      handleSend(pendingMessage);
      onPendingConsumed?.();
    }
  }, [pendingMessage]);

  const handleSend = async (text?: string) => {
    const msg = text || input;
    if (!msg.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: msg,
      time: getTime(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    await new Promise((r) => setTimeout(r, 1200 + Math.random() * 800));

    const responseText =
      mockResponses[msg] ||
      `I'd be happy to help with "${msg}"! For real-time assistance at MetLife Stadium during FIFA World Cup 2026, I can help with directions, crowd levels, food, transport, and much more. What specific information do you need? 🏟️`;

    const assistantMessage: Message = {
      id: Date.now() + 1,
      role: "assistant",
      content: responseText,
      time: getTime(),
    };
    setMessages((prev) => [...prev, assistantMessage]);
    setIsTyping(false);
  };

  return (
    <div className="glass-card rounded-2xl flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-white/8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="relative">
            <div className="w-8 h-8 rounded-full bg-brand-green/20 border border-brand-green/40 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-brand-green" />
            </div>
          </div>
          <div>
            <div className="text-white text-sm font-semibold">AI Assistant</div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-brand-green font-medium">
          <div className="w-1.5 h-1.5 rounded-full bg-brand-green live-indicator" />
          Online
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3 min-h-0">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={cn(
                "flex gap-2",
                msg.role === "user" ? "flex-row-reverse" : "flex-row"
              )}
            >
              <div
                className={cn(
                  "w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold mt-0.5",
                  msg.role === "assistant"
                    ? "bg-brand-green/20 border border-brand-green/40"
                    : "bg-white/10"
                )}
              >
                {msg.role === "assistant" ? (
                  <Sparkles className="w-3.5 h-3.5 text-brand-green" />
                ) : (
                  <User className="w-3.5 h-3.5 text-gray-300" />
                )}
              </div>
              <div className={cn("max-w-[75%]", msg.role === "user" ? "items-end" : "items-start")}>
                <div
                  className={cn(
                    "px-3 py-2 rounded-xl text-xs leading-relaxed whitespace-pre-wrap",
                    msg.role === "assistant"
                      ? "bg-white/8 text-gray-200 rounded-tl-sm"
                      : "bg-brand-green text-black font-medium rounded-tr-sm"
                  )}
                >
                  {msg.content}
                </div>
                <div className={cn("text-[9px] text-gray-500 mt-1", msg.role === "user" ? "text-right" : "text-left")}>
                  {msg.time}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-2"
          >
            <div className="w-7 h-7 rounded-full bg-brand-green/20 border border-brand-green/40 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-3.5 h-3.5 text-brand-green" />
            </div>
            <div className="px-3 py-2.5 rounded-xl bg-white/8 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested prompts */}
      {messages.length < 3 && (
        <div className="px-3 pb-2 flex flex-wrap gap-1.5">
          {mockSuggestedPrompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => handleSend(prompt)}
              className="text-[10px] px-2.5 py-1.5 rounded-lg bg-white/8 text-gray-300 hover:bg-brand-green/20 hover:text-brand-green transition-colors border border-white/10"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="p-3 pt-0">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !isTyping && handleSend()}
            placeholder="Ask me anything..."
            className="w-full h-10 pl-4 pr-10 rounded-xl bg-white/8 border border-white/10 text-xs text-gray-200 placeholder:text-gray-500 focus:outline-none focus:border-brand-green/50 transition-all"
          />
          <button
            onClick={() => handleSend()}
            disabled={isTyping || !input.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-lg bg-brand-green flex items-center justify-center disabled:opacity-40 hover:bg-brand-green-dark transition-colors"
          >
            <Send className="w-3 h-3 text-black" />
          </button>
        </div>
        <p className="text-[9px] text-gray-600 text-center mt-1.5">
          AI responses may not always be 100% accurate.
        </p>
      </div>
    </div>
  );
}
