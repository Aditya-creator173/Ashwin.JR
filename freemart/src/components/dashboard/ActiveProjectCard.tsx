"use client";

import { motion } from "framer-motion";
import { projects, freelancers } from "@/lib/mockData";
import Image from "next/image";

/**
 * ActiveProjectCard
 * ─────────────────
 * Bento Slot 1 (Wide): Active project tracker with neon progress bar
 * and subtle in-progress shimmer overlay.
 */
export function ActiveProjectCard() {
  const project = projects[0];
  const freelancer = freelancers.find((f) => f.id === project.freelancerId);

  return (
    <motion.div
      className="surface spotlight-card card-in-progress col-span-full lg:col-span-2 p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="text-fluid-xs text-zinc-500 uppercase tracking-[0.15em] font-medium">
            Active Project
          </p>
          <h3 className="text-fluid-lg font-semibold text-white mt-1.5 tracking-tight">
            {project.title}
          </h3>
        </div>
        <span
          className={`px-2.5 py-1 rounded-full text-[11px] font-medium ${
            project.status === "in-progress"
              ? "bg-indigo-500/15 text-indigo-400 border border-indigo-500/20"
              : project.status === "review"
                ? "bg-amber-500/15 text-amber-400 border border-amber-500/20"
                : "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
          }`}
        >
          {project.status === "in-progress"
            ? "In Progress"
            : project.status === "review"
              ? "Under Review"
              : "Completed"}
        </span>
      </div>

      {/* Progress Bar — Neon Glow */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-fluid-xs text-zinc-500">Progress</span>
          <span className="text-fluid-xs font-semibold text-white font-mono">
            {project.progress}%
          </span>
        </div>
        <div className="w-full h-1.5 bg-zinc-800/80 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-indigo-600 via-indigo-500 to-indigo-400 progress-glow"
            initial={{ width: 0 }}
            animate={{ width: `${project.progress}%` }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          />
        </div>
      </div>

      {/* Milestones */}
      <div className="space-y-2 mb-5">
        {project.milestones.map((ms, i) => (
          <div
            key={ms.id}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-all duration-200"
          >
            <div
              className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] shrink-0 font-medium ${
                ms.status === "completed"
                  ? "bg-emerald-500/20 text-emerald-400"
                  : ms.status === "in-progress"
                    ? "bg-indigo-500/20 text-indigo-400 pulse-glow"
                    : "bg-zinc-800 text-zinc-600"
              }`}
            >
              {ms.status === "completed" ? "✓" : i + 1}
            </div>
            <span
              className={`text-xs flex-1 ${
                ms.status === "completed" ? "text-zinc-500 line-through" : "text-zinc-300"
              }`}
            >
              {ms.title}
            </span>
            <span className="text-[11px] text-zinc-500 font-mono">
              ${ms.amount.toLocaleString()}
            </span>
          </div>
        ))}
      </div>

      {/* Freelancer Attribution */}
      {freelancer && (
        <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
          <Image
            src={freelancer.avatar}
            alt={freelancer.name}
            width={28}
            height={28}
            className="rounded-full ring-1 ring-white/10"
            unoptimized
          />
          <div>
            <p className="text-xs font-medium text-zinc-300">{freelancer.name}</p>
            <p className="text-[10px] text-zinc-500">{freelancer.title}</p>
          </div>
          <span className="ml-auto text-[10px] text-zinc-600">
            Collaborating with <span className="text-zinc-400">Ashwin</span>
          </span>
        </div>
      )}
    </motion.div>
  );
}
