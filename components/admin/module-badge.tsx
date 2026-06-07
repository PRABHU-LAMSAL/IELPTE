import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { QuestionModule } from "@/types/admin";

const moduleColors: Record<QuestionModule, string> = {
  reading: "bg-blue-50 text-blue-700 border-blue-200",
  listening: "bg-emerald-50 text-emerald-700 border-emerald-200",
  writing: "bg-amber-50 text-amber-700 border-amber-200",
  speaking: "bg-purple-50 text-purple-700 border-purple-200",
};

export function ModuleBadge({ module }: { module: QuestionModule }) {
  return (
    <Badge
      variant="outline"
      className={cn("capitalize", moduleColors[module])}
    >
      {module}
    </Badge>
  );
}
