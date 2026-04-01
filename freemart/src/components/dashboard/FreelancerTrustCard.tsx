"use client";

import { motion } from "framer-motion";
import { freelancers } from "@/lib/mockData";
import Image from "next/image";

/**
 * FreelancerTrustCard
 * ───────────────────
 * Bento Slot 2 (Medium): Trust center showing top freelancers with verified badges.
 * Uses `layoutId` on avatars for shared element transitions.
 */
export function FreelancerTrustCard() {
  const topFreelancers = freelancers.filter((f) => f.verified).slice(0, 3);

  return (
    <motion.div
      className="surface spotlight-card col-span-full sm:col-span-1 p-5"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      <p className="text-fluid-xs text-zinc-500 uppercase tracking-widest font-medium mb-1">
        Verified Talent
      </p>
      <h3 className="text-fluid-base font-semibold text-white mb-4">
        Trust Center
      </h3>

      <div className="space-y-3">
        {topFreelancers.map((fl, i) => (
          <motion.div
            key={fl.id}
            className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-white/[0.08] hover:bg-white/[0.04] transition-all duration-200 cursor-pointer group"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
          >
            <motion.div layoutId={`avatar-${fl.id}`} className="relative shrink-0">
              <Image
                src={fl.avatar}
                alt={fl.name}
                width={36}
                height={36}
                className="rounded-full ring-1 ring-white/10"
                unoptimized
              />
              {fl.verified && (
                <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-zinc-900 flex items-center justify-center">
                  <svg width="7" height="7" viewBox="0 0 12 12" fill="white">
                    <path d="M10 3L4.5 8.5L2 6" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
            </motion.div>

            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-zinc-200 truncate group-hover:text-white transition-colors">
                {fl.name}
              </p>
              <p className="text-[10px] text-zinc-500 truncate">{fl.title}</p>
            </div>

            <div className="text-right shrink-0">
              <div className="flex items-center gap-0.5">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="#F59E0B">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                <span className="text-[11px] font-medium text-zinc-300">{fl.rating}</span>
              </div>
              <p className="text-[9px] text-zinc-600">{fl.reviews} reviews</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
