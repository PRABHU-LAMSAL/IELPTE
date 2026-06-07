"use client";

import { Download, Pencil, Trash2, Upload } from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { FilterBar } from "@/components/admin/filter-bar";
import { AdminDataTable } from "@/components/admin/admin-data-table";
import { ModuleBadge } from "@/components/admin/module-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { adminQuestions } from "@/data/admin/question-bank";
import type { AdminQuestion } from "@/types/admin";

export default function QuestionBankPage() {
  const columns = [
    {
      key: "id",
      header: "ID",
      render: (row: AdminQuestion) => (
        <span className="font-mono text-xs text-muted-foreground">
          {row.id}
        </span>
      ),
    },
    {
      key: "module",
      header: "Module",
      render: (row: AdminQuestion) => <ModuleBadge module={row.module} />,
    },
    {
      key: "type",
      header: "Type",
      render: (row: AdminQuestion) => (
        <span className="text-sm">{row.type}</span>
      ),
    },
    {
      key: "topic",
      header: "Topic",
      render: (row: AdminQuestion) => (
        <span className="font-medium">{row.topic}</span>
      ),
    },
    {
      key: "difficulty",
      header: "Difficulty",
      render: (row: AdminQuestion) => (
        <Badge
          variant="outline"
          className={
            row.difficulty === "easy"
              ? "bg-emerald-50 text-emerald-700"
              : row.difficulty === "hard"
                ? "bg-red-50 text-red-700"
                : "bg-amber-50 text-amber-700"
          }
        >
          {row.difficulty}
        </Badge>
      ),
    },
    {
      key: "tags",
      header: "Tags",
      render: (row: AdminQuestion) => (
        <div className="flex flex-wrap gap-1">
          {row.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-[10px]">
              {tag}
            </Badge>
          ))}
        </div>
      ),
    },
    {
      key: "used",
      header: "Used In",
      render: (row: AdminQuestion) => (
        <span className="text-sm">{row.usedInTests} tests</span>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      className: "text-right",
      render: () => (
        <div className="flex justify-end gap-1">
          <Button variant="ghost" size="icon">
            <Pencil className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon">
            <Trash2 className="h-4 w-4 text-danger" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6 lg:p-8">
      <PageHeader
        title="Question Bank"
        description="Manage questions across all test modules"
        actionLabel="Add Question"
      />

      <div className="mt-6 flex flex-wrap gap-3">
        <Button variant="outline" size="sm">
          <Upload className="h-4 w-4" />
          Bulk Upload
        </Button>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4" />
          Export Questions
        </Button>
      </div>

      <div className="mt-6">
        <FilterBar
          searchPlaceholder="Search questions by topic or tag..."
          filters={[
            {
              label: "Module",
              options: ["All Modules", "Reading", "Listening", "Writing", "Speaking"],
            },
            {
              label: "Type",
              options: [
                "All Types",
                "MCQ",
                "Fill in the blanks",
                "Audio MCQ",
                "Essay Task 2",
              ],
            },
            {
              label: "Difficulty",
              options: ["All Levels", "Easy", "Medium", "Hard"],
            },
          ]}
        />
      </div>

      <div className="mt-4">
        <AdminDataTable
          columns={columns}
          data={adminQuestions}
          keyExtractor={(row) => row.id}
        />
      </div>

      <p className="mt-4 text-sm text-muted-foreground">
        {adminQuestions.length} questions in bank
      </p>
    </div>
  );
}
