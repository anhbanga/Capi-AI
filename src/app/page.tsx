import { HeroBanner } from "@/components/hero-banner";
import { RecentJobs } from "@/components/recent-jobs";
import { Sidebar } from "@/components/sidebar";
import { StatGrid } from "@/components/stat-grid";
import { Topbar } from "@/components/topbar";
import { WorkflowCard } from "@/components/workflow-card";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />
        <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-6 animate-fade-in">
            <HeroBanner />
            <StatGrid />
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_320px]">
              <WorkflowCard />
              <RecentJobs />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
