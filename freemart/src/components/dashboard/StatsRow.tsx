"use client";

import { motion } from "framer-motion";
import { dashboardStats } from "@/lib/mockData";

interface StatItem {
  label: string;
  value: string | number;
  change?: string;
  positive?: boolean;
  icon: React.ReactNode;
}

/**
 * StatsRow
 * ────────
 * A row of animated stat cards rendered below the Bento grid.
 */
export function StatsRow() {
  const stats: StatItem[] = [
    {
      label: "Active Projects",
      value: dashboardStats.activeProjects,
      change: "+1 this week",
      positive: true,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      ),
    },
    {
      label: "Total Earnings",
      value: `$${dashboardStats.totalEarnings.toLocaleString()}`,
      change: "+12% this month",
      positive: true,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      ),
    },
    {
      label: "Pending Payments",
      value: `$${dashboardStats.pendingPayments.toLocaleString()}`,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
    },
    {
      label: "Avg Response",
      value: dashboardStats.avgResponseTime,
      change: "-0.3 hrs",
      positive: true,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          className="surface spotlight-card p-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.4 + i * 0.08 }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-zinc-500">{stat.icon}</span>
            {stat.change && (
              <span
                className={`text-[10px] font-medium px-1.5 py-0.5 rounded-md ${
                  stat.positive
                    ? "bg-emerald-500/10 text-emerald-400"
                    : "bg-red-500/10 text-red-400"
                }`}
              >
                {stat.change}
              </span>
            )}
          </div>
          <p className="text-fluid-xl font-bold text-white tracking-tight">
            {stat.value}
          </p>
          <p className="text-fluid-xs text-zinc-500 mt-0.5">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
}
