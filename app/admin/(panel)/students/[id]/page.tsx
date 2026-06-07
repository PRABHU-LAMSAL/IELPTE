import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  KeyRound,
  Mail,
  Phone,
  UserX,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/admin/status-badge";
import { ModuleBadge } from "@/components/admin/module-badge";
import { adminStudents, studentTestHistory } from "@/data/admin/students";

interface StudentProfilePageProps {
  params: Promise<{ id: string }>;
}

export default async function StudentProfilePage({
  params,
}: StudentProfilePageProps) {
  const { id } = await params;
  const student = adminStudents.find((s) => s.id === id);

  if (!student) notFound();

  return (
    <div className="p-6 lg:p-8">
      <Button variant="ghost" size="sm" asChild className="-ml-2 mb-6">
        <Link href="/admin/students">
          <ArrowLeft className="h-4 w-4" />
          Back to Students
        </Link>
      </Button>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="border-border/60 shadow-soft lg:col-span-1">
          <CardContent className="p-6 text-center">
            <Avatar className="mx-auto h-20 w-20">
              <AvatarFallback className="text-xl">
                {student.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <h1 className="mt-4 text-xl font-bold text-navy">{student.name}</h1>
            <StatusBadge status={student.status} className="mt-2" />
            <div className="mt-6 space-y-3 text-left text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                {student.email}
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                {student.phone}
              </div>
            </div>
            <div className="mt-6 flex flex-col gap-2">
              <Button variant="outline" size="sm">
                <KeyRound className="h-4 w-4" />
                Reset Password
              </Button>
              <Button variant="outline" size="sm" className="text-danger">
                <UserX className="h-4 w-4" />
                {student.status === "blocked" ? "Unblock" : "Block"} Student
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6 lg:col-span-2">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: "Tests Completed", value: student.testsCompleted },
              { label: "Average Band", value: student.averageBand.toFixed(1) },
              { label: "Batch", value: student.batch },
            ].map((stat) => (
              <Card key={stat.label} className="border-border/60 shadow-soft">
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-navy">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="border-border/60 shadow-soft">
            <CardHeader>
              <CardTitle className="text-base">Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              {[
                { label: "Branch", value: student.branch },
                { label: "Joined", value: student.joinedAt },
                {
                  label: "Last Active",
                  value: new Date(student.lastActive).toLocaleString(),
                },
                { label: "Student ID", value: student.id },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="mt-0.5 text-sm font-medium">{item.value}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-border/60 shadow-soft">
            <CardHeader>
              <CardTitle className="text-base">Test History</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {studentTestHistory.map((test) => (
                <div
                  key={test.id}
                  className="flex items-center justify-between rounded-lg border border-border/60 p-3"
                >
                  <div>
                    <p className="text-sm font-medium">{test.testTitle}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <ModuleBadge module={test.module} />
                      <span className="text-xs text-muted-foreground">
                        {test.date}
                      </span>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-accent">
                    {test.bandScore}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-border/60 border-dashed shadow-soft">
            <CardContent className="p-6 text-center text-sm text-muted-foreground">
              Speaking recordings and writing submissions — coming in Phase 2
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
