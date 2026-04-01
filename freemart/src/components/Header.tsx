"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { currentUser, notifications } from "@/lib/mockData";
import Image from "next/image";

export function Header() {
  const [showNotifs, setShowNotifs] = useState(false);
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="sticky top-0 w-full px-4 sm:px-6 lg:px-8 pt-3 pb-0" style={{ zIndex: 40 }}>
      <header
        className="max-w-7xl mx-auto w-full rounded-2xl border-[0.5px] border-white/[0.08] px-5 py-2.5 flex items-center justify-between backdrop-blur-2xl backdrop-saturate-[1.8]"
        style={{
          background: "rgba(11, 11, 15, 0.7)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.3), 0 0 0 0.5px rgba(255,255,255,0.06) inset",
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <span className="text-white font-bold text-xs">F</span>
          </div>
          <span className="text-fluid-base font-semibold tracking-tight text-white">
            FREE<span className="text-indigo-400">MART</span>
          </span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-0.5">
          {["Dashboard", "Jobs", "Talent", "Messages"].map((item) => (
            <button
              key={item}
              className={`px-3.5 py-1.5 rounded-lg text-[13px] font-medium transition-all duration-200 ${
                item === "Dashboard"
                  ? "bg-white/[0.08] text-white"
                  : "text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.04]"
              }`}
            >
              {item}
            </button>
          ))}
        </nav>

        {/* Right Side — with breathing room */}
        <div className="flex items-center gap-2">
          {/* Search Hint */}
          <button
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06] text-zinc-500 text-xs hover:border-white/[0.12] hover:bg-white/[0.05] transition-all duration-200"
            onClick={() =>
              window.dispatchEvent(new CustomEvent("toggle-command-palette"))
            }
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <span className="text-zinc-600">Search...</span>
            <kbd className="ml-1 px-1.5 py-0.5 rounded bg-white/[0.06] text-[10px] font-mono text-zinc-600">
              ⌘K
            </kbd>
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              className="relative p-2 rounded-lg hover:bg-white/[0.06] transition-colors text-zinc-500 hover:text-zinc-300"
              onClick={() => setShowNotifs(!showNotifs)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
              </svg>
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-indigo-500 rounded-full text-[9px] font-bold flex items-center justify-center text-white ring-2 ring-[#0B0B0F]">
                  {unreadCount}
                </span>
              )}
            </button>

            <AnimatePresence>
              {showNotifs && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-11 w-80 rounded-xl border border-white/[0.08] backdrop-blur-2xl backdrop-saturate-[1.5] overflow-hidden shadow-2xl"
                  style={{ background: "rgba(18, 18, 22, 0.97)", zIndex: 50 }}
                >
                  <div className="p-3 border-b border-white/[0.06]">
                    <h3 className="text-sm font-semibold text-white">Notifications</h3>
                  </div>
                  <div className="max-h-72 overflow-y-auto">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`px-3 py-2.5 border-b border-white/[0.04] hover:bg-white/[0.04] transition-colors cursor-pointer ${
                          !notif.read ? "bg-indigo-500/[0.04]" : ""
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          {!notif.read && (
                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                          )}
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-zinc-200 truncate">
                              {notif.title}
                            </p>
                            <p className="text-[11px] text-zinc-500 mt-0.5 truncate">
                              {notif.description}
                            </p>
                            <span className="text-[10px] text-zinc-600 mt-1 block">
                              {notif.time}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Divider */}
          <div className="w-px h-5 bg-white/[0.06] mx-1 hidden sm:block" />

          {/* User Avatar */}
          <div className="flex items-center gap-2.5 pl-1">
            <Image
              src={currentUser.avatar}
              alt={currentUser.name}
              width={28}
              height={28}
              className="rounded-full ring-1 ring-white/10"
              unoptimized
            />
            <span className="hidden lg:block text-[13px] font-medium text-zinc-300">
              {currentUser.name}
            </span>
          </div>
        </div>
      </header>
    </div>
  );
}
