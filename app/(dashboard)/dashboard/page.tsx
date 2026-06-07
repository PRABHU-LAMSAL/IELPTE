import Link from "next/link";
import {
  Award,
  BookOpen,
  Clock,
  Flame,
  Play,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DashboardCard } from "@/components/dashboard/dashboard-card";
import { ScoreCard, MockTestCard } from "@/components/dashboard/score-card";
import { mockTests } from "@/data/tests";
import { recentScores, studentStats, dummyStudent } from "@/data/results";
import { FadeIn, FadeInItem, FadeInStagger } from "@/components/motion/fade-in";
import { AnimatedCard } from "@/components/motion/animated-card";

export default function DashboardPage() {
  return (
    <div className="p-6 lg:p-8">
      <FadeIn>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-navy">
            Welcome back, {dummyStudent.name.split(" ")[0]} 👋
          </h1>
          <p className="mt-1 text-muted-foreground">
            Target band:{" "}
            <span className="font-medium text-foreground">
              {dummyStudent.targetBand}
            </span>{" "}
            · Exam date:{" "}
            <span className="font-medium text-foreground">
              {new Date(dummyStudent.examDate).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </p>
        </div>
        <Button variant="navy" asChild>
          <Link href="/test/reading/reading-01">
            <Play className="h-4 w-4" />
            Continue Practice
          </Link>
        </Button>
      </div>
      </FadeIn>

      <FadeInStagger className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <FadeInItem>
        <DashboardCard
          title="Tests Completed"
          value={studentStats.testsCompleted}
          icon={BookOpen}
          iconColor="bg-blue-50 text-accent"
          trend={{ value: "+3 this week", positive: true }}
        />
        </FadeInItem>
        <FadeInItem>
        <DashboardCard
          title="Average Score"
          value={`${studentStats.averageScore}%`}
          icon={Award}
          iconColor="bg-emerald-50 text-success-dark"
          trend={{ value: "+5.2%", positive: true }}
        />
        </FadeInItem>
        <FadeInItem>
        <DashboardCard
          title="Study Hours"
          value={`${studentStats.studyHours}h`}
          icon={Clock}
          iconColor="bg-amber-50 text-amber-700"
        />
        </FadeInItem>
        <FadeInItem>
        <DashboardCard
          title="Current Streak"
          value={`${studentStats.currentStreak} days`}
          icon={Flame}
          iconColor="bg-orange-50 text-orange-600"
          trend={{ value: "Personal best!", positive: true }}
        />
        </FadeInItem>
      </FadeInStagger>

      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        {/* Recent scores */}
        <div className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-navy">Recent Scores</h2>
            <Link
              href="/results/reading-01"
              className="text-sm text-accent hover:underline"
            >
              View all
            </Link>
          </div>
          <FadeInStagger className="space-y-3">
            {recentScores.map((score) => (
              <FadeInItem key={score.id}>
                <AnimatedCard>
                  <ScoreCard score={score} />
                </AnimatedCard>
              </FadeInItem>
            ))}
          </FadeInStagger>
        </div>

        {/* Progress chart placeholder */}
        <div className="lg:col-span-3">
          <Card className="h-full border-border/60 shadow-soft">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div>
                <CardTitle className="text-base font-semibold">
                  Score Progress
                </CardTitle>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  Your performance over the last 30 days
                </p>
              </div>
              <Badge variant="success">+1.2 bands</Badge>
            </CardHeader>
            <CardContent>
              <div className="flex h-48 items-end justify-between gap-2 px-2">
                {[6.0, 6.5, 6.5, 7.0, 6.5, 7.0, 7.5].map((score, i) => (
                  <div key={i} className="flex flex-1 flex-col items-center gap-2">
                    <span className="text-[10px] font-medium text-muted-foreground">
                      {score}
                    </span>
                    <div
                      className="w-full rounded-t-lg bg-accent/80 transition-all"
                      style={{ height: `${((score - 5) / 3) * 100}%` }}
                    />
                    <span className="text-[10px] text-muted-foreground">
                      {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-lg bg-muted/50 px-3 py-2">
                <TrendingUp className="h-4 w-4 text-success-dark" />
                <p className="text-xs text-muted-foreground">
                  Chart placeholder — connect to analytics API later
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Available mock tests */}
      <div className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-navy">Available Mock Tests</h2>
          <Link
            href="/dashboard/tests"
            className="text-sm text-accent hover:underline"
          >
            See all tests
          </Link>
        </div>
        <FadeInStagger className="grid gap-4 sm:grid-cols-2">
          {mockTests.slice(0, 4).map((test) => (
            <FadeInItem key={test.id}>
              <AnimatedCard>
                <MockTestCard {...test} />
              </AnimatedCard>
            </FadeInItem>
          ))}
        </FadeInStagger>
      </div>
    </div>
  );
}
