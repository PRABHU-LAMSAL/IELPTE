import { PageHeader } from "@/components/admin/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { adminBatches } from "@/data/admin/students";

export default function BatchesPage() {
  return (
    <div className="p-6 lg:p-8">
      <PageHeader
        title="Batch Management"
        description="Create and manage class batches"
        actionLabel="Create Batch"
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {adminBatches.map((batch) => (
          <Card key={batch.id} className="border-border/60 shadow-soft">
            <CardContent className="p-5">
              <h3 className="text-lg font-semibold text-navy">{batch.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {batch.schedule}
              </p>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Students</span>
                  <span className="font-medium">{batch.studentCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Teacher</span>
                  <span className="font-medium">{batch.teacher}</span>
                </div>
              </div>
              <Button variant="outline" className="mt-4 w-full" size="sm">
                Manage Batch
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
