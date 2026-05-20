import Link from "next/link";
import {
  Activity,
  BookOpenCheck,
  ClipboardList,
  LayoutDashboard,
  type LucideIcon,
  RotateCcw,
  ScrollText,
  Settings,
  Sparkles,
  Video,
} from "lucide-react";
import { cn } from "@/lib/utils";

type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  active?: boolean;
};

const workspace: NavItem[] = [
  { label: "Tổng quan", href: "#", icon: LayoutDashboard, active: true },
  { label: "Tạo video", href: "#", icon: Video },
  { label: "Theo dõi job", href: "#", icon: Activity },
  { label: "Nhật ký log", href: "#", icon: ScrollText },
];

const system: NavItem[] = [
  { label: "Hướng dẫn nhanh", href: "#", icon: BookOpenCheck },
  { label: "Cài đặt", href: "#", icon: Settings },
  { label: "Mở lại Onboarding", href: "#", icon: RotateCcw },
];

export function Sidebar() {
  return (
    <aside className="hidden w-[244px] shrink-0 flex-col border-r border-border bg-sidebar text-sidebar-foreground lg:flex">
      <div className="flex h-[68px] items-center gap-3 px-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-icon shadow-cta">
          <Sparkles className="h-5 w-5 text-white" strokeWidth={2.25} />
        </div>
        <div className="leading-tight">
          <p className="text-[15px] font-semibold text-foreground">QCST Video Auto</p>
          <p className="text-[11px] text-muted-foreground">Tự động nhanh, tạo bền vững</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pt-2 pb-4 scrollbar-thin">
        <NavGroup title="Workspace" items={workspace} />
        <NavGroup title="Hệ thống" items={system} className="mt-6" />
      </nav>

      <LicenseCard />
    </aside>
  );
}

function NavGroup({
  title,
  items,
  className,
}: {
  title: string;
  items: NavItem[];
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col", className)}>
      <p className="px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground/80">
        {title}
      </p>
      <ul className="flex flex-col gap-0.5">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.label}>
              <Link
                href={item.href}
                className={cn(
                  "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                  item.active
                    ? "bg-sidebar-accent font-semibold text-sidebar-accent-foreground"
                    : "text-sidebar-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                <Icon
                  className={cn(
                    "h-[18px] w-[18px]",
                    item.active ? "text-sidebar-accent-foreground" : "text-muted-foreground"
                  )}
                  strokeWidth={item.active ? 2.25 : 1.75}
                />
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function LicenseCard() {
  return (
    <div className="m-3 rounded-xl border border-border bg-card p-4 shadow-soft">
      <div className="flex items-center gap-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-success-soft text-success">
          <ClipboardList className="h-3.5 w-3.5" strokeWidth={2.25} />
        </span>
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          License
        </p>
      </div>
      <p className="mt-3 text-base font-semibold text-foreground">Local Basic</p>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
        <div className="h-full w-[68%] rounded-full gradient-cta" />
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        Hết hạn sau <span className="font-semibold text-foreground">248 ngày</span>
      </p>
    </div>
  );
}
