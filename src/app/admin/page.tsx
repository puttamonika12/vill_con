import { AdminComplaintsTable } from "@/components/admin-complaints-table";
import { mockComplaints } from "@/lib/mock-data";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <p className="text-muted-foreground">
        Manage all submitted complaints from villagers.
      </p>
      <AdminComplaintsTable complaints={mockComplaints} />
    </div>
  );
}
