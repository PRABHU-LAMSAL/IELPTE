"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Eye,
  KeyRound,
  MoreHorizontal,
  Pencil,
  UserX,
} from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { FilterBar } from "@/components/admin/filter-bar";
import { AdminDataTable } from "@/components/admin/admin-data-table";
import { StatusBadge } from "@/components/admin/status-badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { adminStudents } from "@/data/admin/students";
import type { AdminStudent } from "@/types/admin";

export default function StudentsPage() {
  const [students] = useState(adminStudents);

  const columns = [
    {
      key: "student",
      header: "Student",
      render: (row: AdminStudent) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9">
            <AvatarFallback className="text-xs">
              {row.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium">{row.name}</p>
            <p className="text-xs text-muted-foreground">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: "batch",
      header: "Batch",
      render: (row: AdminStudent) => (
        <span className="text-sm">{row.batch}</span>
      ),
    },
    {
      key: "branch",
      header: "Branch",
      render: (row: AdminStudent) => (
        <span className="text-sm text-muted-foreground">{row.branch}</span>
      ),
    },
    {
      key: "tests",
      header: "Tests",
      render: (row: AdminStudent) => (
        <span className="text-sm">{row.testsCompleted}</span>
      ),
    },
    {
      key: "band",
      header: "Avg Band",
      render: (row: AdminStudent) => (
        <span className="font-semibold text-accent">
          {row.averageBand.toFixed(1)}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (row: AdminStudent) => <StatusBadge status={row.status} />,
    },
    {
      key: "actions",
      header: "Actions",
      className: "text-right",
      render: (row: AdminStudent) => (
        <div className="flex items-center justify-end gap-1">
          <Button variant="ghost" size="icon" asChild>
            <Link href={`/admin/students/${row.id}`}>
              <Eye className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon" title="Edit">
            <Pencil className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" title="Reset password">
            <KeyRound className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" title="Block">
            <UserX className="h-4 w-4" />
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
        title="Student Management"
        description="Add, edit, and manage students across all branches"
        actionLabel="Add Student"
      />

      <div className="mt-6">
        <FilterBar
          searchPlaceholder="Search by name, email, or phone..."
          filters={[
            {
              label: "Status",
              options: ["All Status", "Active", "Inactive", "Blocked"],
            },
            {
              label: "Batch",
              options: ["All Batches", "IELTS-A", "IELTS-B", "PTE-1"],
            },
            {
              label: "Branch",
              options: [
                "All Branches",
                "Kathmandu Main",
                "Pokhara Branch",
              ],
            },
          ]}
        />
      </div>

      <div className="mt-4">
        <AdminDataTable
          columns={columns}
          data={students}
          keyExtractor={(row) => row.id}
        />
      </div>

      <p className="mt-4 text-sm text-muted-foreground">
        Showing {students.length} of {students.length} students
      </p>
    </div>
  );
}
