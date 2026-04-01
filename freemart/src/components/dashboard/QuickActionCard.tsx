"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MagneticButton } from "@/components/MagneticButton";

/**
 * QuickActionCard
 * ───────────────
 * Bento Slot 3 (Small): Post-a-Job quick action with
 * Magnetic Pull CTA and optimistic UI simulation.
 */
export function QuickActionCard() {
  const [posted, setPosted] = useState(false);

  const handlePost = () => {
    // Optimistic: flip immediately
    setPosted(true);

    // Trigger Dynamic Island "loading"
    window.dispatchEvent(
      new CustomEvent("dynamic-island", {
        detail: { type: "loading", message: "Publishing job..." },
      })
    );

    // Simulate server delay, then trigger success
    setTimeout(() => {
      window.dispatchEvent(
        new CustomEvent("dynamic-island", {
          detail: { type: "success", message: "Job posted successfully!" },
        })
      );
    }, 1500);

    // Reset after 4s
    setTimeout(() => setPosted(false), 4000);
  };

  return (
    <motion.div
      className="surface spotlight-card col-span-full sm:col-span-1 p-5 flex flex-col justify-between"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
    >
      <div>
        <p className="text-fluid-xs text-zinc-500 uppercase tracking-widest font-medium mb-1">
          Quick Action
        </p>
        <h3 className="text-fluid-base font-semibold text-white mb-2">
          Post a Job
        </h3>
        <p className="text-fluid-xs text-zinc-400 leading-relaxed mb-5">
          Create a new listing and start receiving proposals from verified
          freelancers within hours.
        </p>
      </div>

      <MagneticButton
        onClick={handlePost}
        variant={posted ? "secondary" : "primary"}
        disabled={posted}
        className="w-full justify-center"
      >
        <motion.span
          key={posted ? "posted" : "post"}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.15 }}
        >
          {posted ? "✓ Posted" : "Post New Job"}
        </motion.span>
      </MagneticButton>
    </motion.div>
  );
}
