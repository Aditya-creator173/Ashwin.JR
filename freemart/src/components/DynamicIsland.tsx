"use client";

import { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";

type IslandState = {
  type: "idle" | "loading" | "success" | "error";
  message: string;
};

/**
 * DynamicIsland 2.0
 * ─────────────────
 * Portal-mounted morphing notification pill.
 * HIDDEN by default — only animates into view when an event fires.
 *
 * Event API:
 *   window.dispatchEvent(new CustomEvent("dynamic-island", { detail: { type, message } }))
 */
export function DynamicIsland() {
  const [mounted, setMounted] = useState(false);
  const [state, setState] = useState<IslandState>({ type: "idle", message: "" });

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleIslandEvent = useCallback((e: Event) => {
    const detail = (e as CustomEvent<IslandState>).detail;
    setState(detail);

    if (detail.type !== "idle") {
      setTimeout(() => setState({ type: "idle", message: "" }), 3500);
    }
  }, []);

  useEffect(() => {
    window.addEventListener("dynamic-island", handleIslandEvent);
    return () => window.removeEventListener("dynamic-island", handleIslandEvent);
  }, [handleIslandEvent]);

  if (!mounted) return null;

  const isActive = state.type !== "idle";

  const bgColor = {
    idle: "rgba(24, 24, 27, 0.8)",
    loading: "rgba(24, 24, 27, 0.95)",
    success: "rgba(16, 185, 129, 0.12)",
    error: "rgba(239, 68, 68, 0.12)",
  };

  const borderColor = {
    idle: "rgba(255, 255, 255, 0.05)",
    loading: "rgba(99, 102, 241, 0.4)",
    success: "rgba(16, 185, 129, 0.35)",
    error: "rgba(239, 68, 68, 0.35)",
  };

  const icons = {
    idle: null,
    loading: (
      <motion.div
        className="w-4 h-4 rounded-full border-2 border-indigo-400 border-t-transparent"
        animate={{ rotate: 360 }}
        transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
      />
    ),
    success: (
      <motion.svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      >
        <motion.path
          d="M3 8.5L6.5 12L13 4"
          stroke="#10B981"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        />
      </motion.svg>
    ),
    error: (
      <motion.span
        className="text-red-400 text-sm font-semibold"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      >
        ✕
      </motion.span>
    ),
  };

  return createPortal(
    <div
      className="fixed top-5 left-1/2 -translate-x-1/2 pointer-events-none"
      style={{ zIndex: 50 }}
    >
      <AnimatePresence>
        {isActive && (
          <motion.div
            layout
            className="flex items-center justify-center gap-2 backdrop-blur-2xl overflow-hidden pointer-events-auto"
            style={{
              background: bgColor[state.type],
              border: `0.5px solid ${borderColor[state.type]}`,
              boxShadow:
                state.type === "success"
                  ? "0 0 30px rgba(16, 185, 129, 0.15), 0 8px 32px rgba(0,0,0,0.4)"
                  : state.type === "error"
                    ? "0 0 30px rgba(239, 68, 68, 0.15), 0 8px 32px rgba(0,0,0,0.4)"
                    : "0 8px 32px rgba(0,0,0,0.4)",
            }}
            initial={{ width: 40, height: 38, borderRadius: 19, opacity: 0, scale: 0.8 }}
            animate={{
              width: state.type === "loading" ? 180 : 260,
              height: 38,
              borderRadius: 19,
              opacity: 1,
              scale: 1,
            }}
            exit={{ width: 40, height: 38, borderRadius: 19, opacity: 0, scale: 0.8 }}
            transition={{
              layout: { type: "spring", stiffness: 400, damping: 28 },
              opacity: { duration: 0.2 },
              scale: { type: "spring", stiffness: 500, damping: 30 },
            }}
          >
            <motion.div
              key={state.type + state.message}
              className="flex items-center gap-2 px-4"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15, delay: 0.05 }}
            >
              {icons[state.type]}
              <span
                className="text-xs font-medium whitespace-nowrap"
                style={{
                  color:
                    state.type === "success"
                      ? "#10B981"
                      : state.type === "error"
                        ? "#EF4444"
                        : "#F9FAFB",
                }}
              >
                {state.message}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>,
    document.body
  );
}
