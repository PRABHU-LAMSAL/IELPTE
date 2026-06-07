import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { RecentScore, TestModule } from "@/types";

const moduleColors: Record<TestModule, string> = {
  reading: "bg-blue-50 text-blue-700",
  listening: "bg-emerald-50 text-emerald-700",
  writing: "bg-amber-50 text-amber-700",
  speaking: "bg-slate-100 text-slate-600",
};

interface ScoreCardProps {
  score: RecentScore;
  className?: string;
}

export function ScoreCard({ score, className }: ScoreCardProps) {
  return (
    <Card className={cn("border-border/60 shadow-soft", className)}>
      <CardContent className="flex items-center justify-between p-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className={cn("capitalize", moduleColors[score.module])}
            >
              {score.module}
            </Badge>
            <span className="text-xs text-muted-foreground">{score.date}</span>
          </div>
          <p className="mt-2 truncate text-sm font-semibold">{score.testTitle}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Score: {score.score}/40
          </p>
        </div>
        <div className="ml-4 text-right">
          <p className="text-2xl font-bold text-accent">
            {score.bandScore.toFixed(1)}
          </p>
          <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
            Band
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

interface MockTestCardProps {
  id: string;
  title: string;
  module: TestModule;
  duration: number;
  questionCount: number;
  difficulty: string;
  status: string;
  description: string;
}

export function MockTestCard({
  id,
  title,
  module,
  duration,
  questionCount,
  difficulty,
  status,
  description,
}: MockTestCardProps) {
  const href =
    module === "reading" ? `/test/reading/${id}` : `/dashboard/tests`;

  return (
    <Card className="group border-border/60 shadow-soft transition-shadow hover:shadow-card">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <Badge
                variant="outline"
                className={cn("capitalize", moduleColors[module])}
              >
                {module}
              </Badge>
              <Badge variant="secondary" className="capitalize">
                {difficulty}
              </Badge>
              {status === "completed" && (
                <Badge variant="success">Completed</Badge>
              )}
              {status === "in_progress" && (
                <Badge variant="warning">In Progress</Badge>
              )}
            </div>
            <h3 className="mt-3 font-semibold leading-snug">{title}</h3>
            <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">
              {description}
            </p>
            <p className="mt-3 text-xs text-muted-foreground">
              {duration} min · {questionCount} questions
            </p>
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <Link
            href={href}
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-navy-light"
          >
            {status === "completed" ? "Retake" : "Start Test"}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
