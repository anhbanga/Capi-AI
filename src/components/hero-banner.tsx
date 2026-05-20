import { CheckCircle2, Sparkles } from "lucide-react";

type Chip = {
  label: string;
  tone?: "success" | "neutral";
};

const chips: Chip[] = [
  { label: "License hoạt động" },
  { label: "API đã kết nối" },
  { label: "Preset GPU Mode" },
  { label: "Output: E:\\QCST_Output" },
  { label: "12 link sẵn sàng" },
];

export function HeroBanner() {
  return (
    <section className="rounded-2xl border border-border bg-card p-6 shadow-card gradient-hero">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl gradient-icon shadow-cta">
            <Sparkles className="h-6 w-6 text-white" strokeWidth={2.25} />
          </div>
          <div>
            <h1 className="text-[22px] font-semibold leading-tight text-foreground">
              Sẵn sàng tạo video
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Mọi thiết lập đã ổn. Bắt đầu job mới chỉ trong vài giây.
            </p>
          </div>
        </div>

        <button
          type="button"
          className="inline-flex h-12 items-center justify-center gap-2 self-start rounded-full px-6 text-sm font-semibold text-white shadow-cta gradient-cta transition-transform hover:-translate-y-0.5 lg:self-auto"
        >
          <Sparkles className="h-4 w-4" strokeWidth={2.25} />
          Bắt đầu tạo video
        </button>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {chips.map((chip) => (
          <span
            key={chip.label}
            className="inline-flex items-center gap-1.5 rounded-full border border-success/25 bg-success-soft px-3 py-1.5 text-xs font-medium text-success"
          >
            <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2.25} />
            {chip.label}
          </span>
        ))}
      </div>
    </section>
  );
}
