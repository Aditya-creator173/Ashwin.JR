"use client";

import { motion } from "framer-motion";
import { jobPostings } from "@/lib/mockData";

/**
 * RecentJobsCard
 * ──────────────
 * Bento Slot 4 (Wide): Recent job postings with progressive disclosure.
 * Cards show minimal info initially but expand on hover.
 */
export function RecentJobsCard() {
  return (
    <motion.div
      className="surface spotlight-card col-span-full p-5"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.35 }}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-fluid-xs text-zinc-500 uppercase tracking-widest font-medium">
            Marketplace
          </p>
          <h3 className="text-fluid-base font-semibold text-white mt-1">
            Recent Job Postings
          </h3>
        </div>
        <button className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors font-medium">
          View All →
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {jobPostings.map((job, i) => (
          <motion.div
            key={job.id}
            className="group relative p-4 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:border-indigo-500/30 hover:bg-white/[0.04] transition-all duration-300 cursor-pointer overflow-hidden"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 + i * 0.08 }}
            whileHover={{ y: -2 }}
          >
            {/* Urgency Indicator */}
            <div
              className={`w-1.5 h-1.5 rounded-full absolute top-4 right-4 ${
                job.urgency === "high"
                  ? "bg-red-400 pulse-glow"
                  : job.urgency === "medium"
                    ? "bg-amber-400"
                    : "bg-zinc-600"
              }`}
            />

            <h4 className="text-sm font-medium text-zinc-200 group-hover:text-white transition-colors pr-4 mb-2">
              {job.title}
            </h4>

            {/* Minimal info — always visible */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              {job.skills.slice(0, 2).map((skill) => (
                <span
                  key={skill}
                  className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.06] text-[10px] text-zinc-400"
                >
                  {skill}
                </span>
              ))}
              {job.skills.length > 2 && (
                <span className="text-[10px] text-zinc-600 px-1">
                  +{job.skills.length - 2}
                </span>
              )}
            </div>

            {/* Progressive Disclosure — visible on hover */}
            <div className="overflow-hidden">
              <motion.div
                className="text-[11px] text-zinc-500 leading-relaxed"
                initial={false}
                animate={{ height: "auto", opacity: 1 }}
              >
                <p className="line-clamp-2 group-hover:line-clamp-none transition-all duration-300">
                  {job.description}
                </p>
              </motion.div>
            </div>

            <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/[0.04]">
              <span className="text-xs font-medium text-indigo-400">
                ${job.budget.min.toLocaleString()} – ${job.budget.max.toLocaleString()}
              </span>
              <span className="text-[10px] text-zinc-600">
                {job.proposals} proposals
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
