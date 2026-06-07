import Link from "next/link";
import { Eye, TrendingDown, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { FilterBar } from "@/components/admin/filter-bar";
import { AdminDataTable } from "@/components/admin/admin-data-table";
import { ModuleBadge } from "@/components/admin/module-badge";
import { DashboardCard } from "@/components/dashboard/dashboard-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { adminResults, analyticsSummary } from "@/data/admin/results";
import type { AdminResult } from "@/types/admin";

export default function ResultsPage() {
  const columns = [
    {
      key: "student",
      header: "Student",
      render: (row: AdminResult) => (
        <Link
          href={`/admin/students/${row.studentId}`}
          className="font-medium text-accent hover:underline"
        >
          {row.studentName}
        </Link>
      ),
    },
    {
      key: "test",
      header: "Test",
      render: (row: AdminResult) => (
        <span className="text-sm">{row.testTitle}</span>
      ),
    },
    {
      key: "module",
      header: "Module",
      render: (row: AdminResult) => <ModuleBadge module={row.module} />,
    },
    {
      key: "score",
      header: "Score",
      render: (row: AdminResult) => (
        <span className="text-sm">
          {row.module === "writing" ? "—" : `${row.score}/40`}
        </span>
      ),
    },
    {
      key: "band",
      header: "Band",
      render: (row: AdminResult) => (
        <span className="font-bold text-accent">{row.bandScore}</span>
      ),
    },
    {
      key: "time",
      header: "Time",
      render: (row: AdminResult) => (
        <span className="text-sm text-muted-foreground">{row.timeSpent}</span>
      ),
    },
    {
      key: "date",
      header: "Completed",
      render: (row: AdminResult) => (
        <span className="text-sm text-muted-foreground">
          {new Date(row.completedAt).toLocaleDateString()}
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      className: "text-right",
      render: (row: AdminResult) => (
        <Button variant="ghost" size="icon" asChild>
          <Link href={`/results/${row.id}`}>
            <Eye className="h-4 w-4" />
          </Link>
        </Button>
      ),
    },
  ];

  const analytics = analyticsSummary;

  return (
    <div className="p-6 lg:p-8">
      <PageHeader
        title="Results & Analytics"
        description="View student performance and institute-wide analytics"
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          title="Reading Accuracy"
          value={`${analytics.readingAccuracy}%`}
          icon={TrendingUp}
          trend={{ value: "+4.2%", positive: true }}
        />
        <DashboardCard
          title="Listening Performance"
          value={`${analytics.listeningPerformance}%`}
          icon={TrendingUp}
          iconColor="bg-emerald-50 text-success-dark"
        />
        <DashboardCard
          title="Avg Time / Question"
          value={analytics.avgTimePerQuestion}
          icon={TrendingDown}
          iconColor="bg-amber-50 text-amber-700"
        />
        <DashboardCard
          title="Total Submissions"
          value={analytics.totalSubmissions.toLocaleString()}
          icon={TrendingUp}
          iconColor="bg-blue-50 text-accent"
        />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <Card className="border-border/60 shadow-soft lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Section-wise Performance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { label: "Reading", value: 72, color: "bg-accent" },
              { label: "Listening", value: 68, color: "bg-emerald-500" },
              { label: "Writing", value: 65, color: "bg-amber-500" },
              { label: "Speaking", value: 0, color: "bg-slate-300" },
            ].map((item) => (
              <div key={item.label}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="font-medium">{item.label}</span>
                  <span className="text-muted-foreground">
                    {item.value > 0 ? `${item.value}%` : "Coming soon"}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-border/60 shadow-soft">
          <CardHeader>
            <CardTitle className="text-base">Weakness Analysis</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {[
              "Inference questions — 58% accuracy",
              "Notes completion — needs practice",
              "Task 1 vocabulary — below average",
              "Time management — 22% overtime",
            ].map((item) => (
              <div
                key={item}
                className="rounded-lg border border-border/60 bg-muted/20 px-3 py-2"
              >
                {item}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="mt-8">
        <h2 className="mb-4 text-lg font-semibold text-navy">
          Recent Submissions
        </h2>
        <FilterBar
          searchPlaceholder="Search by student or test..."
          filters={[
            {
              label: "Module",
              options: ["All Modules", "Reading", "Listening", "Writing"],
            },
          ]}
        />
      </div>

      <div className="mt-4">
        <AdminDataTable
          columns={columns}
          data={adminResults}
          keyExtractor={(row) => row.id}
        />
      </div>
    </div>
  );
}
