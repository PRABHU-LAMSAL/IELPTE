import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  RotateCcw,
  XCircle,
  MinusCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Sidebar } from "@/components/layout/sidebar";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { DashboardCard } from "@/components/dashboard/dashboard-card";
import { latestResult } from "@/data/results";
import { readingTestMeta } from "@/data/questions";
import { formatDuration } from "@/lib/utils";

interface ResultPageProps {
  params: Promise<{ testId: string }>;
}

export default async function ResultPage({ params }: ResultPageProps) {
  const { testId } = await params;
  void testId;

  const result = latestResult;
  const scorePercent = Math.round(
    (result.correctAnswers / result.totalQuestions) * 100
  );

  return (
    <div className="flex h-screen overflow-hidden bg-surface">
      <Sidebar className="hidden lg:flex" />
      <div className="flex flex-1 flex-col overflow-hidden">
        <DashboardHeader title="Test Results" />
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          <div className="mb-6">
            <Button variant="ghost" size="sm" asChild className="-ml-2">
              <Link href="/dashboard">
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
              </Link>
            </Button>
          </div>

          {/* Hero score */}
          <Card className="overflow-hidden border-border/60 shadow-card">
            <div className="bg-gradient-to-br from-navy to-navy-light p-8 text-white">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <Badge className="mb-3 bg-white/20 text-white hover:bg-white/20">
                    {result.module.charAt(0).toUpperCase() +
                      result.module.slice(1)}
                  </Badge>
                  <h1 className="text-2xl font-bold">{result.testTitle}</h1>
                  <p className="mt-2 text-sm text-white/60">
                    Completed on{" "}
                    {new Date(result.completedAt).toLocaleDateString("en-US", {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <div className="flex items-center gap-8">
                  <div className="text-center">
                    <p className="text-5xl font-bold text-accent-light">
                      {result.bandScore.toFixed(1)}
                    </p>
                    <p className="mt-1 text-sm text-white/60">Band Score</p>
                  </div>
                  <div className="hidden h-16 w-px bg-white/20 sm:block" />
                  <div className="text-center">
                    <p className="text-5xl font-bold">{scorePercent}%</p>
                    <p className="mt-1 text-sm text-white/60">Accuracy</p>
                  </div>
                </div>
              </div>
            </div>
            <CardContent className="p-6">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Overall progress</span>
                <span className="font-semibold">
                  {result.correctAnswers}/{result.totalQuestions} correct
                </span>
              </div>
              <Progress value={scorePercent} className="mt-2 h-2" />
            </CardContent>
          </Card>

          {/* Performance cards */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <DashboardCard
              title="Correct Answers"
              value={result.correctAnswers}
              subtitle={`of ${result.totalQuestions} questions`}
              icon={CheckCircle2}
              iconColor="bg-emerald-50 text-success-dark"
            />
            <DashboardCard
              title="Incorrect Answers"
              value={result.incorrectAnswers}
              icon={XCircle}
              iconColor="bg-red-50 text-danger"
            />
            <DashboardCard
              title="Unanswered"
              value={result.unanswered}
              icon={MinusCircle}
              iconColor="bg-slate-100 text-slate-600"
            />
            <DashboardCard
              title="Time Spent"
              value={formatDuration(result.timeSpentSeconds)}
              subtitle={`of ${readingTestMeta.durationMinutes} min allowed`}
              icon={Clock}
              iconColor="bg-blue-50 text-accent"
            />
          </div>

          {/* Breakdown */}
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <Card className="border-border/60 shadow-soft">
              <CardHeader>
                <CardTitle className="text-base">Answer Breakdown</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  {
                    label: "Correct",
                    count: result.correctAnswers,
                    color: "bg-success",
                    percent:
                      (result.correctAnswers / result.totalQuestions) * 100,
                  },
                  {
                    label: "Incorrect",
                    count: result.incorrectAnswers,
                    color: "bg-danger",
                    percent:
                      (result.incorrectAnswers / result.totalQuestions) * 100,
                  },
                  {
                    label: "Unanswered",
                    count: result.unanswered,
                    color: "bg-muted-foreground/40",
                    percent:
                      (result.unanswered / result.totalQuestions) * 100,
                  },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="mb-1.5 flex justify-between text-sm">
                      <span className="font-medium">{item.label}</span>
                      <span className="text-muted-foreground">
                        {item.count} ({Math.round(item.percent)}%)
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className={`h-full rounded-full ${item.color}`}
                        style={{ width: `${item.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-border/60 shadow-soft">
              <CardHeader>
                <CardTitle className="text-base">Performance Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  {
                    label: "Reading Speed",
                    value: "Good",
                    badge: "success" as const,
                  },
                  {
                    label: "Comprehension",
                    value: "Strong",
                    badge: "success" as const,
                  },
                  {
                    label: "Time Management",
                    value: "On Track",
                    badge: "secondary" as const,
                  },
                  {
                    label: "Inference Questions",
                    value: "Needs Work",
                    badge: "warning" as const,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between rounded-lg border border-border/60 px-4 py-3"
                  >
                    <span className="text-sm">{item.label}</span>
                    <Badge variant={item.badge}>{item.value}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button variant="navy" size="lg" asChild>
              <Link href="/test/reading/reading-01">
                <RotateCcw className="h-4 w-4" />
                Practice Again
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/dashboard">Back to Dashboard</Link>
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
}
