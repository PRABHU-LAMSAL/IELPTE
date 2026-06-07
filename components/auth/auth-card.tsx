import { GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface AuthCardProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

export function AuthCard({
  title,
  subtitle,
  children,
  footer,
  className,
}: AuthCardProps) {
  return (
    <Card
      className={cn(
        "border-border/60 bg-white/90 shadow-card backdrop-blur-sm transition-shadow hover:shadow-lg",
        className
      )}
    >
      <CardHeader className="space-y-4 pb-2 text-center sm:text-left">
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy shadow-soft">
            <GraduationCap className="h-6 w-6 text-white" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              IELPTE
            </p>
            <CardTitle className="text-2xl font-bold text-navy">
              {title}
            </CardTitle>
          </div>
        </div>
        <CardDescription className="text-sm leading-relaxed">
          {subtitle}
        </CardDescription>
      </CardHeader>
      <CardContent>{children}</CardContent>
      {footer && (
        <div className="border-t border-border/60 px-6 py-4">
          {footer}
        </div>
      )}
    </Card>
  );
}
