"use client";

import { Bell, Plus, Search } from "lucide-react";
import { AdminMobileNav } from "@/components/admin/admin-mobile-nav";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { dummyAdmin } from "@/data/admin/navigation";

interface AdminHeaderProps {
  title?: string;
  action?: { label: string; onClick?: () => void };
}

export function AdminHeader({ title, action }: AdminHeaderProps) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border bg-white px-4 sm:px-6">
      <AdminMobileNav />
      {title ? (
        <h1 className="text-lg font-semibold text-navy">{title}</h1>
      ) : (
        <div className="relative max-w-md flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search students, tests, questions..."
            className="h-9 bg-muted/50 pl-9"
          />
          <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground sm:inline-flex">
            ⌘K
          </kbd>
        </div>
      )}

      <div className="flex items-center gap-3">
        {action && (
          <Button variant="navy" size="sm" className="hidden sm:flex">
            <Plus className="h-4 w-4" />
            {action.label}
          </Button>
        )}
        <button
          type="button"
          className="relative rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-danger text-[9px] font-bold text-white">
            5
          </span>
        </button>
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="text-xs">
              {dummyAdmin.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div className="hidden sm:block">
            <p className="text-sm font-medium leading-none">{dummyAdmin.name}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {dummyAdmin.role}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
