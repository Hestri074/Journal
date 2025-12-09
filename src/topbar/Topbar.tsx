import { Search, Bell, Moon, Sun } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useTheme } from "@/theme/Theme";

export function Topbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur">
      <div className="flex h-16 items-center justify-between px-6">
        {/* Search */}
        <div className="relative w-full max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search..." className="pl-10" />
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          {/* Notification button (nanti kita isi dropdown) */}
          <Button variant="outline" size="icon">
            <Bell className="h-4 w-4" />
          </Button>

          {/* Dark mode toggle */}
          <Button variant="outline" size="icon" onClick={toggleTheme}>
            {theme === "light" ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </Button>

          {/* Profile avatar (nanti kita jadikan dropdown) */}
          <Avatar>
            <AvatarImage src="https://i.pravatar.cc/100" />
            <AvatarFallback>VN</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
