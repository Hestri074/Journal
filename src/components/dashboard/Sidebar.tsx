import {
  LayoutDashboard,
  Users,
  BarChart3,
  Settings,
  Menu,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"
import { Button } from "@/components/ui/button"

export function Sidebar() {
  const [open, setOpen] = useState(true)

  const items = [
    { icon: LayoutDashboard, label: "Overview", active: true },
    { icon: Users, label: "Users" },
    { icon: BarChart3, label: "Reports" },
    { icon: Settings, label: "Settings" },
  ]

  return (
    <aside
      className={cn(
        "border-r bg-card h-screen transition-all duration-300 hidden md:flex flex-col",
        open ? "w-64" : "w-20"
      )}
    >
      <div className="flex h-16 items-center px-4 justify-between">
        <h1 className={cn("font-bold text-lg", !open && "hidden")}>
          TweakDash
        </h1>
        <Button variant="ghost" size="icon" onClick={() => setOpen(!open)}>
          <Menu className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex-1 px-2 space-y-1 mt-4">
        {items.map((item) => (
          <button
            key={item.label}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2 w-full text-sm",
              item.active
                ? "bg-primary text-primary-foreground shadow"
                : "hover:bg-muted"
            )}
          >
            <item.icon className="h-4 w-4" />
            {open && item.label}
          </button>
        ))}
      </div>
    </aside>
  )
}
