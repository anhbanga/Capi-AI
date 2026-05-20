import { ArrowRight, Download, FileText, type LucideIcon, Sparkles, SlidersHorizontal } from "lucide-react";

type Step = {
  index: string;
  label: string;
  meta: string;
  icon: LucideIcon;
};

const steps: Step[] = [
  { index: "1", label: "Thêm link", meta: "links.txt", icon: FileText },
  { index: "2", label: "Chọn xử lý", meta: "Sub, B-roll, Branding", icon: SlidersHorizontal },
  { index: "3", label: "Tạo video", meta: "Tự động chạy", icon: Sparkles },
  { index: "4", label: "Nhận output", meta: "Mở thư mục", icon: Download },
];

export function WorkflowCard() {
  return (
    <section className="rounded-2xl border border-border bg-card p-6 shadow-soft">
      <header className="flex items-start justify-between">
        <div>
          <h2 className="text-base font-semibold text-foreground">Quy trình 4 bước</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Từ link gốc đến file output cuối cùng.
          </p>
        </div>
      </header>

      <ol className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, idx) => (
          <li key={step.index} className="relative flex flex-col items-center text-center">
            {idx < steps.length - 1 && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-7 left-[calc(50%+32px)] hidden h-px w-[calc(100%-64px)] bg-gradient-to-r from-border via-border to-transparent lg:block"
              />
            )}
            {idx < steps.length - 1 && (
              <ArrowRight
                aria-hidden="true"
                className="pointer-events-none absolute top-[22px] right-[-10px] hidden h-3 w-3 text-muted-foreground/60 lg:block"
              />
            )}
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-secondary text-foreground shadow-soft">
              <step.icon className="h-5 w-5" strokeWidth={1.75} />
            </div>
            <p className="mt-4 text-sm font-semibold text-foreground">
              {step.index}. {step.label}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{step.meta}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
