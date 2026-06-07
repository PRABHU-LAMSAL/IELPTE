import { type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";

interface DashboardCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  iconColor?: string;
  trend?: { value: string; positive: boolean };
  className?: string;
}

export function DashboardCard({
  title,
  value,
  subtitle,
  icon: Icon,
  iconColor = "bg-blue-50 text-accent",
  trend,
  className,
}: DashboardCardProps) {
  return (
    <Card className={cn("border-border/60 shadow-soft", className)}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-xl",
              iconColor
            )}
          >
            <Icon className="h-5 w-5" />
          </div>
          {trend && (
            <span
              className={cn(
                "text-xs font-medium",
                trend.positive ? "text-success-dark" : "text-danger"
              )}
            >
              {trend.positive ? "↑" : "↓"} {trend.value}
            </span>
          )}
        </div>
        <div className="mt-4">
          <p className="text-2xl font-bold tracking-tight">{value}</p>
          <p className="mt-0.5 text-sm text-muted-foreground">{title}</p>
          {subtitle && (
            <p className="mt-1 text-xs text-muted-foreground/80">{subtitle}</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
