import {
  CheckCircle2,
  Cpu,
  FileText,
  KeyRound,
  type LucideIcon,
} from "lucide-react";
import { formatViNumber } from "@/lib/utils";

type StatCard = {
  label: string;
  value: string;
  meta: string;
  icon: LucideIcon;
};

const cards: StatCard[] = [
  {
    label: "Link sẵn sàng",
    value: formatViNumber(12),
    meta: "Trong links.txt",
    icon: FileText,
  },
  {
    label: "Video đã tạo",
    value: formatViNumber(1402),
    meta: "Thành công 98%",
    icon: CheckCircle2,
  },
  {
    label: "API Gemini",
    value: "Connected",
    meta: "AI-****-X921",
    icon: KeyRound,
  },
  {
    label: "Preset máy",
    value: "GPU Mode",
    meta: "RTX 4070 Ti",
    icon: Cpu,
  },
];

export function StatGrid() {
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <StatCardItem key={card.label} {...card} />
      ))}
    </section>
  );
}

function StatCardItem({ label, value, meta, icon: Icon }: StatCard) {
  return (
    <article className="group rounded-2xl border border-border bg-card p-5 shadow-soft transition-shadow hover:shadow-card">
      <div className="flex items-start justify-between">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          {label}
        </p>
        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-secondary text-muted-foreground transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
          <Icon className="h-3.5 w-3.5" strokeWidth={2} />
        </span>
      </div>
      <p className="mt-5 text-[32px] font-semibold leading-none tracking-tight text-foreground">
        {value}
      </p>
      <p className="mt-2 text-xs text-muted-foreground">{meta}</p>
    </article>
  );
}
