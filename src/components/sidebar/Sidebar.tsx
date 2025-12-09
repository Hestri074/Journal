import { LayoutDashboard, Users, BarChart3, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { NavLink } from "react-router-dom";

const items = [
  { icon: LayoutDashboard, label: "Overview", to: "/" },
  { icon: Users, label: "Users", to: "/users" },
  { icon: BarChart3, label: "Reports", to: "/reports" },
  { icon: Settings, label: "Settings", to: "/settings" },
];

export function Sidebar() {
  return (
    <aside className="flex h-screen w-64 flex-col border-r bg-card">
      <div className="flex h-16 items-center border-b px-4">
        <span className="text-lg font-semibold tracking-tight">TweakDash</span>
      </div>

      <nav className="flex-1 space-y-1 px-2 py-4">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                "flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm transition",
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )
            }
          >
            <item.icon className="h-4 w-4" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
