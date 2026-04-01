"use client";

import { ActiveProjectCard } from "./ActiveProjectCard";
import { FreelancerTrustCard } from "./FreelancerTrustCard";
import { QuickActionCard } from "./QuickActionCard";
import { StatsRow } from "./StatsRow";
import { RecentJobsCard } from "./RecentJobsCard";

/**
 * DashboardGrid
 * ─────────────
 * Assembles the Bento Grid layout.
 * 4-column on desktop → 2-column on tablet → 1-column on mobile.
 */
export function DashboardGrid() {
  return (
    <div className="space-y-4">
      {/* Stats Row */}
      <StatsRow />

      {/* Main Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Slot 1 — Wide: Active Project */}
        <ActiveProjectCard />

        {/* Slot 2 — Medium: Trust Center */}
        <FreelancerTrustCard />

        {/* Slot 3 — Small: Quick Action */}
        <QuickActionCard />
      </div>

      {/* Slot 4 — Full Width: Recent Jobs */}
      <RecentJobsCard />
    </div>
  );
}
