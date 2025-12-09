import { DashboardLayout } from "@/layout/DashboardLayout";

export default function UsersPage() {
  return (
    <DashboardLayout>
      <div className="mb-4">
        <h1 className="text-2xl font-semibold tracking-tight">Users</h1>
        <p className="text-sm text-muted-foreground">
          Manage application users and roles.
        </p>
      </div>
    </DashboardLayout>
  );
}
