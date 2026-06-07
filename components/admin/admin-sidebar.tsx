"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  ClipboardList,
  Database,
  FileText,
  GraduationCap,
  Headphones,
  Layers,
  LayoutDashboard,
  LogOut,
  Settings,
  TrendingUp,
  UserCircle,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { adminNavSections, dummyAdmin } from "@/data/admin/navigation";
import type { AdminNavItem } from "@/types/admin";

const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard,
  Users,
  UserCircle,
  Layers,
  BarChart3,
  FileText,
  ClipboardList,
  Database,
  Headphones,
  TrendingUp,
  Settings,
};

function NavLink({
  item,
  pathname,
}: {
  item: AdminNavItem;
  pathname: string;
}) {
  const Icon = iconMap[item.icon] ?? LayoutDashboard;
  const isActive =
    item.href &&
    (pathname === item.href ||
      (item.href !== "/admin/dashboard" && pathname.startsWith(item.href)));

  if (item.disabled) {
    return (
      <span
        className="flex cursor-not-allowed items-center gap-3 rounded-lg px-3 py-2 text-sm text-white/30"
        title="Coming in Phase 2"
      >
        <Icon className="h-4 w-4 shrink-0" />
        <span className="flex-1">{item.label}</span>
        <Badge className="bg-white/10 text-[9px] text-white/40">Soon</Badge>
      </span>
    );
  }

  if (!item.href) return null;

  return (
    <Link
      href={item.href}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200",
        isActive
          ? "bg-white/15 text-white"
          : "text-white/70 hover:bg-white/10 hover:text-white"
      )}
    >
      <Icon className="h-4 w-4 shrink-0" />
      <span className="flex-1">{item.label}</span>
      {item.badge !== undefined && (
        <Badge className="h-5 min-w-5 justify-center rounded-full bg-warning px-1.5 text-[10px] font-bold text-navy">
          {item.badge}
        </Badge>
      )}
    </Link>
  );
}

export function AdminSidebar({ className }: { className?: string }) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "flex h-full w-64 shrink-0 flex-col bg-navy text-white",
        className
      )}
    >
      <div className="flex h-16 items-center gap-2.5 border-b border-white/10 px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
          <GraduationCap className="h-4 w-4 text-white" />
        </div>
        <div>
          <p className="text-sm font-bold leading-tight">IELPTE</p>
          <p className="text-[10px] text-white/50">Admin Console</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {adminNavSections.map((section) => (
          <div key={section.label} className="mb-4">
            {section.children ? (
              <>
                <p className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-wider text-white/40">
                  {section.label}
                </p>
                <div className="space-y-0.5">
                  {section.children.map((child) => (
                    <NavLink
                      key={child.label}
                      item={child}
                      pathname={pathname}
                    />
                  ))}
                </div>
              </>
            ) : (
              <div className="space-y-0.5">
                <NavLink item={section} pathname={pathname} />
              </div>
            )}
          </div>
        ))}
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="flex items-center gap-3 rounded-xl bg-white/10 p-3">
          <Avatar className="h-9 w-9">
            <AvatarFallback className="bg-accent text-xs">
              {dummyAdmin.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{dummyAdmin.name}</p>
            <p className="truncate text-xs text-white/50">{dummyAdmin.role}</p>
          </div>
          <Link
            href="/admin/login"
            className="rounded-lg p-1.5 text-white/50 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Log out"
          >
            <LogOut className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
