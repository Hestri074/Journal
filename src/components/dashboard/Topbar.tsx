import { Search, Bell } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ThemeToggle } from "@/components/theme/theme-toggle"

export function Topbar() {
  return (
    <header className="border-b bg-background/80 backdrop-blur sticky top-0 z-10">
      <div className="flex h-16 items-center justify-between px-6">
        <div className="relative w-full max-w-xs">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search..." className="pl-10" />
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          <Button variant="outline" size="icon">
            <Bell className="h-4 w-4" />
          </Button>

          <Avatar>
            <AvatarImage src="https://i.pravatar.cc/150" />
            <AvatarFallback>VN</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  )
}
