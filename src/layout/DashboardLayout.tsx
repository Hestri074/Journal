import type { ReactNode } from "react";
import { Sidebar } from "@/components/sidebar/Sidebar";
import { Topbar } from "@/components/topbar/Topbar";

export function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex flex-1 flex-col bg-muted/30">
        <Topbar />

        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
