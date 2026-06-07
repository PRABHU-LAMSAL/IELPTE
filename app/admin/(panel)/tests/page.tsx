"use client";

import {
  Copy,
  Eye,
  MoreHorizontal,
  Pencil,
  Trash2,
} from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { FilterBar } from "@/components/admin/filter-bar";
import { AdminDataTable } from "@/components/admin/admin-data-table";
import { StatusBadge } from "@/components/admin/status-badge";
import { ModuleBadge } from "@/components/admin/module-badge";
import { Button } from "@/components/ui/button";
import { adminMockTests } from "@/data/admin/tests";
import type { AdminMockTest } from "@/types/admin";

export default function MockTestsPage() {
  const columns = [
    {
      key: "title",
      header: "Test",
      render: (row: AdminMockTest) => (
        <div>
          <p className="font-medium">{row.title}</p>
          <p className="text-xs text-muted-foreground">
            {row.duration} min · {row.questionCount} questions
          </p>
        </div>
      ),
    },
    {
      key: "module",
      header: "Module",
      render: (row: AdminMockTest) => <ModuleBadge module={row.module} />,
    },
    {
      key: "difficulty",
      header: "Difficulty",
      render: (row: AdminMockTest) => (
        <span className="capitalize text-sm">{row.difficulty}</span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (row: AdminMockTest) => <StatusBadge status={row.status} />,
    },
    {
      key: "attempts",
      header: "Attempts",
      render: (row: AdminMockTest) => (
        <span className="text-sm">{row.attempts.toLocaleString()}</span>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      className: "text-right",
      render: () => (
        <div className="flex items-center justify-end gap-1">
          <Button variant="ghost" size="icon" title="Preview">
            <Eye className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" title="Edit">
            <Pencil className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" title="Duplicate">
            <Copy className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" title="Delete">
            <Trash2 className="h-4 w-4 text-danger" />
          </Button>
          <Button variant="ghost" size="icon">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6 lg:p-8">
      <PageHeader
        title="Mock Test Management"
        description="Create, schedule, and publish computer-based mock tests"
        actionLabel="Create Test"
      />

      <div className="mt-6 grid gap-4 sm:grid-cols-4">
        {[
          { label: "Published", count: 3, color: "text-success-dark" },
          { label: "Draft", count: 1, color: "text-muted-foreground" },
          { label: "Scheduled", count: 1, color: "text-accent" },
          { label: "Total Attempts", count: "3,076", color: "text-navy" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-border/60 bg-white p-4 shadow-soft"
          >
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.count}</p>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <FilterBar
          searchPlaceholder="Search tests..."
          filters={[
            {
              label: "Module",
              options: ["All Modules", "Reading", "Listening", "Writing", "Speaking"],
            },
            {
              label: "Status",
              options: ["All Status", "Published", "Draft", "Scheduled"],
            },
          ]}
        />
      </div>

      <div className="mt-4">
        <AdminDataTable
          columns={columns}
          data={adminMockTests}
          keyExtractor={(row) => row.id}
        />
      </div>
    </div>
  );
}
