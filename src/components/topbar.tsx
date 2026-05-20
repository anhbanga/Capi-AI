"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Bell, Cpu, Link2, Monitor, Moon, Sparkles, Sun, Wifi } from "lucide-react";
import { cn } from "@/lib/utils";

type ThemeOption = "light" | "dark" | "system";

export function Topbar() {
  return (
    <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between gap-4 border-b border-border bg-surface/85 px-6 backdrop-blur-md">
      <div className="flex min-w-0 items-center gap-6">
        <Breadcrumb />
        <div className="hidden items-center gap-5 md:flex">
          <StatusDot tone="success" icon={<Wifi className="h-3.5 w-3.5" />} label="License Hoạt động" />
          <StatusDot tone="success" icon={<Link2 className="h-3.5 w-3.5" />} label="API Đã kết nối" />
          <StatusDot tone="neutral" icon={<Cpu className="h-3.5 w-3.5" />} label="GPU Mode" />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <ThemeSwitch />
        <button
          type="button"
          className="relative flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          aria-label="Thông báo"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-rose-500" />
        </button>
        <button
          type="button"
          className="hidden h-9 items-center gap-2 rounded-full px-4 text-sm font-semibold text-white shadow-cta gradient-cta transition-transform hover:-translate-y-0.5 sm:inline-flex"
        >
          <Sparkles className="h-4 w-4" strokeWidth={2.25} />
          Bắt đầu tạo video
        </button>
      </div>
    </header>
  );
}

function Breadcrumb() {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
      <span className="text-muted-foreground">QCST Video Auto</span>
      <span className="text-muted-foreground/60">/</span>
      <span className="font-semibold text-foreground">Tổng quan</span>
    </nav>
  );
}

function StatusDot({
  tone,
  icon,
  label,
}: {
  tone: "success" | "neutral";
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2 text-xs text-muted-foreground">
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          tone === "success" ? "bg-success animate-pulse-soft" : "bg-muted-foreground/60"
        )}
      />
      <span className={cn("flex items-center gap-1.5", tone === "success" ? "text-foreground/90" : "text-muted-foreground")}>
        <span className="text-muted-foreground">{icon}</span>
        {label}
      </span>
    </div>
  );
}

function ThemeSwitch() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const current: ThemeOption = ((theme as ThemeOption) ??
    (resolvedTheme as ThemeOption)) || "light";

  const options: { value: ThemeOption; icon: React.ReactNode; label: string }[] = [
    { value: "light", icon: <Sun className="h-4 w-4" />, label: "Giao diện sáng" },
    { value: "dark", icon: <Moon className="h-4 w-4" />, label: "Giao diện tối" },
    { value: "system", icon: <Monitor className="h-4 w-4" />, label: "Theo hệ thống" },
  ];

  return (
    <div className="flex items-center rounded-full border border-border bg-surface p-0.5 shadow-soft">
      {options.map((opt) => {
        const active = mounted && current === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => setTheme(opt.value)}
            aria-label={opt.label}
            aria-pressed={active}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors",
              active && "bg-secondary text-foreground"
            )}
          >
            {opt.icon}
          </button>
        );
      })}
    </div>
  );
}
