"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface FilterBarProps {
  searchPlaceholder?: string;
  filters?: { label: string; options: string[] }[];
}

export function FilterBar({
  searchPlaceholder = "Search...",
  filters = [],
}: FilterBarProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border/60 bg-white p-4 shadow-soft sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder={searchPlaceholder} className="h-9 pl-9" />
      </div>
      {filters.map((filter) => (
        <select
          key={filter.label}
          className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground"
          defaultValue={filter.options[0]}
        >
          {filter.options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      ))}
    </div>
  );
}
