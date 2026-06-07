import Link from "next/link";
import {
  Activity,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  TrendingUp,
  Users,
} from "lucide-react";
import { DashboardCard } from "@/components/dashboard/dashboard-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/admin/status-badge";
import { ModuleBadge } from "@/components/admin/module-badge";
import {
  adminDashboardStats,
  performanceChartData,
  recentActivity,
  studentGrowthData,
  topPerformers,
  upcomingTests,
} from "@/data/admin/dashboard";
import { FadeIn, FadeInItem, FadeInStagger } from "@/components/motion/fade-in";

export default function AdminDashboardPage() {
  const stats = adminDashboardStats;

  return (
    <div className="p-6 lg:p-8">
      <FadeIn>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-navy">
            Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">
            Institute overview and system health
          </p>
        </div>
        <StatusBadge status={stats.systemStatus} />
      </div>
      </FadeIn>

      <FadeInStagger className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <FadeInItem>
        <DashboardCard
          title="Total Students"
          value={stats.totalStudents.toLocaleString()}
          icon={Users}
          trend={{ value: "+6.4%", positive: true }}
        />
        </FadeInItem>
        <FadeInItem>
        <DashboardCard
          title="Active Students"
          value={stats.activeStudents.toLocaleString()}
          icon={Activity}
          iconColor="bg-emerald-50 text-success-dark"
          subtitle={`${Math.round((stats.activeStudents / stats.totalStudents) * 100)}% of total`}
        />
        </FadeInItem>
        <FadeInItem>
        <DashboardCard
          title="Mock Tests Taken"
          value={stats.mockTestsTaken.toLocaleString()}
          icon={BookOpen}
          trend={{ value: "+12%", positive: true }}
        />
        </FadeInItem>
        <FadeInItem>
        <DashboardCard
          title="Average Band Score"
          value={stats.averageScore.toFixed(1)}
          icon={Award}
          iconColor="bg-amber-50 text-amber-700"
          trend={{ value: "+0.3", positive: true }}
        />
        </FadeInItem>
      </FadeInStagger>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <Card className="border-border/60 shadow-soft lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              Performance Trend
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Average band score over time
            </p>
          </CardHeader>
          <CardContent>
            <div className="flex h-48 items-end justify-between gap-3 px-2">
              {performanceChartData.map((d) => (
                <div
                  key={d.month}
                  className="flex flex-1 flex-col items-center gap-2"
                >
                  <span className="text-xs font-medium text-muted-foreground">
                    {d.score}
                  </span>
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-accent to-accent-light"
                    style={{
                      height: `${((d.score - 5) / 3) * 100}%`,
                      minHeight: "20%",
                    }}
                  />
                  <span className="text-[10px] text-muted-foreground">
                    {d.month}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60 shadow-soft">
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              Student Growth
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex h-48 items-end justify-between gap-2">
              {studentGrowthData.map((d) => (
                <div
                  key={d.month}
                  className="flex flex-1 flex-col items-center gap-1"
                >
                  <div
                    className="w-full rounded-t bg-navy/80"
                    style={{
                      height: `${(d.students / 3000) * 100}%`,
                      minHeight: "16%",
                    }}
                  />
                  <span className="text-[9px] text-muted-foreground">
                    {d.month}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-3 flex items-center gap-1 text-xs text-success-dark">
              <TrendingUp className="h-3.5 w-3.5" />
              +740 students this quarter
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <Card className="border-border/60 shadow-soft lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base font-semibold">
              Recent Activity
            </CardTitle>
            <Link href="/admin/students" className="text-sm text-accent hover:underline">
              View all
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentActivity.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 rounded-lg border border-border/60 p-3"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted">
                  <CheckCircle2 className="h-4 w-4 text-accent" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm">{item.message}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {new Date(item.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-border/60 shadow-soft">
            <CardHeader>
              <CardTitle className="text-base font-semibold">
                Upcoming Tests
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingTests.map((test) => (
                <div
                  key={test.id}
                  className="rounded-lg border border-border/60 p-3"
                >
                  <p className="text-sm font-medium">{test.title}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <ModuleBadge module={test.module} />
                    <Badge variant="secondary" className="text-xs">
                      {test.batch}
                    </Badge>
                  </div>
                  <p className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    {new Date(test.scheduledAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-border/60 shadow-soft">
            <CardHeader>
              <CardTitle className="text-base font-semibold">
                Top Performers
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {topPerformers.map((student, i) => (
                <div
                  key={student.id}
                  className="flex items-center justify-between rounded-lg px-2 py-2 hover:bg-muted/30"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-sm font-medium">{student.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {student.batch}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-accent">
                    {student.bandScore}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
