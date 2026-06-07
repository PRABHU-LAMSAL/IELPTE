import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface CheckListProps {
  items: string[];
  className?: string;
  dark?: boolean;
}

export function CheckList({ items, className, dark }: CheckListProps) {
  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm">
          <CheckCircle2
            className={cn(
              "mt-0.5 h-5 w-5 shrink-0",
              dark ? "text-accent-light" : "text-success"
            )}
          />
          <span className={dark ? "text-white/80" : "text-muted-foreground"}>
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}
