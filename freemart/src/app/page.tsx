import { Header } from "@/components/Header";
import { CommandPalette } from "@/components/CommandPalette";
import { DashboardGrid } from "@/components/dashboard/DashboardGrid";
import { currentUser } from "@/lib/mockData";

/**
 * FREEMART Command Dashboard
 * ──────────────────────────
 * Server Component: Pre-renders user data and mock content
 * for SEO before client hydration.
 */
export default function DashboardPage() {
  return (
    <>
      <Header />
      <CommandPalette />

      <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-7xl mx-auto w-full">
        {/* Greeting — Server-rendered via RSC */}
        <section className="mb-8">
          <h1 className="text-fluid-2xl font-bold text-white tracking-tight">
            Hello, {currentUser.name}
          </h1>
          <p className="text-fluid-sm text-zinc-500 mt-1">
            Here&apos;s your command center — everything at a glance.
          </p>
        </section>

        {/* Dashboard Bento Grid */}
        <DashboardGrid />
      </main>
    </>
  );
}
