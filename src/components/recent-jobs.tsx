import { ArrowUpRight, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

type JobStatus = "success" | "warning";

type Job = {
  id: string;
  videos: number;
  status: JobStatus;
  message: string;
};

const jobs: Job[] = [
  { id: "Batch #2024-05-12", videos: 5, status: "success", message: "Hoàn tất" },
  { id: "Batch #2024-05-11", videos: 8, status: "success", message: "Hoàn tất" },
  { id: "Batch #2024-05-10", videos: 3, status: "warning", message: "Lỗi 1 video" },
  { id: "Batch #2024-05-09", videos: 12, status: "success", message: "Hoàn tất" },
  { id: "Batch #2024-05-08", videos: 6, status: "success", message: "Hoàn tất" },
];

export function RecentJobs() {
  return (
    <aside className="rounded-2xl border border-border bg-card p-5 shadow-soft">
      <header className="flex items-center justify-between">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          Job gần nhất
        </h2>
        <Clock className="h-3.5 w-3.5 text-muted-foreground" />
      </header>

      <ul className="mt-4 flex flex-col gap-3">
        {jobs.map((job) => (
          <li key={job.id}>
            <a
              href="#"
              className="group flex items-start justify-between gap-3 rounded-xl border border-transparent bg-secondary/60 px-3.5 py-3 transition-colors hover:border-border hover:bg-secondary"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">{job.id}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{job.videos} video</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                <span
                  className={cn(
                    "text-[11px] font-semibold",
                    job.status === "success" ? "text-success" : "text-amber-500"
                  )}
                >
                  {job.message}
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
