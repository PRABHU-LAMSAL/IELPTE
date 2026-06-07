import { MockTestCard } from "@/components/dashboard/score-card";
import { mockTests } from "@/data/tests";

export default function TestsPage() {
  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-navy">
          Mock Tests
        </h1>
        <p className="mt-1 text-muted-foreground">
          Choose a test module and start practicing under timed conditions.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {mockTests.map((test) => (
          <MockTestCard key={test.id} {...test} />
        ))}
      </div>
    </div>
  );
}
