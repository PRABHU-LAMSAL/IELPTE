import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { dummyStudent, studentStats } from "@/data/results";

export default function ProfilePage() {
  return (
    <div className="p-6 lg:p-8">
      <h1 className="text-2xl font-bold tracking-tight text-navy">Profile</h1>
      <p className="mt-1 text-muted-foreground">
        Manage your account and exam preferences.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <Card className="border-border/60 shadow-soft lg:col-span-1">
          <CardContent className="flex flex-col items-center p-8 text-center">
            <Avatar className="h-20 w-20">
              <AvatarFallback className="text-xl">
                {dummyStudent.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <h2 className="mt-4 text-lg font-semibold">{dummyStudent.name}</h2>
            <p className="text-sm text-muted-foreground">
              {dummyStudent.email}
            </p>
            <Badge variant="navy" className="mt-3">
              Student
            </Badge>
          </CardContent>
        </Card>

        <Card className="border-border/60 shadow-soft lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Exam Goals</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { label: "Target Band Score", value: dummyStudent.targetBand },
              {
                label: "Exam Date",
                value: new Date(dummyStudent.examDate).toLocaleDateString(
                  "en-US",
                  { month: "long", day: "numeric", year: "numeric" }
                ),
              },
              { label: "Tests Completed", value: studentStats.testsCompleted },
              {
                label: "Average Score",
                value: `${studentStats.averageScore}%`,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between border-b border-border/60 pb-4 last:border-0 last:pb-0"
              >
                <span className="text-sm text-muted-foreground">
                  {item.label}
                </span>
                <span className="text-sm font-semibold">{item.value}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
