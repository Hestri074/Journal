import { Link, useLocation } from "react-router-dom";
import {
  DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SiteHeader(){
    const location = useLocation();
    
      const navItems = [
        { label: "Home", path: "/" },
        { label: "Current", path: "/current" },
        { label: "Archives", path: "/archives" },
        { label: "Announcements", path: "/announcements" },
      ];
    
      const aboutItems = [
        { label: "About the Journal", path: "/about" },
        { label: "Submissions", path: "/submission" },
        { label: "Editorial Team", path: "/editorial-team" },
        { label: "Privacy Statement", path: "/privacy-policy" },
        { label: "Contact", path: "/contact" },
      ];
    
      const isAboutActive = aboutItems.some((x) => x.path === location.pathname);


    return (
        <header className="border-b bg-gradient-to-r from-sky-600 via-sky-500 to-indigo-500 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-lg font-bold">
            TH
          </div>
          <div>
            <h1 className="text-xl font-bold leading-tight uppercase tracking-wide">
              ThesisHub
            </h1>
            <p className="text-xs text-sky-100">
              Electronics, Informatics, and Vocational Education
            </p>
          </div>
        </div>

        {/* ISSN + nav */}
        <div className="flex flex-1 flex-col items-start justify-end gap-3 md:items-end">
          <div className="text-[11px] text-sky-100">
            <div>ISSN 2477-2399 (Online)</div>
            <div>ISSN 2580-6424 (Print)</div>
          </div>

          <nav className="flex flex-wrap items-center gap-2 text-xs">
            {navItems.map((item) => (
              <Link key={item.path} to={item.path}>
                <Button
                  variant={
                    location.pathname === item.path ? "secondary" : "ghost"
                  }
                  size="sm"
                  className="h-7 rounded-full px-3 text-[11px] text-white/90 hover:bg-white/20 hover:text-white"
                >
                  {item.label.toUpperCase()}
                </Button>
              </Link>
            ))}

            {/* ABOUT DROPDOWN */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant={isAboutActive ? "secondary" : "ghost"}
                  size="sm"
                  className="h-7 rounded-full px-3 text-[11px] text-white/90 hover:bg-white/20 hover:text-white"
                >
                  ABOUT
                  <ChevronDown className="ml-1 h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                align="end"
                className="w-64 rounded-md bg-slate-700 p-1 text-white shadow-lg"
              >
                {aboutItems.map((a) => {
                const active = location.pathname === a.path;

                return (
                    <DropdownMenuItem key={a.path} asChild>
                    <Link
                        to={a.path}
                        className={`w-full rounded px-3 py-2 text-[12px] font-semibold text-white
                        hover:bg-white/10 focus:bg-white/10
                        ${active ? "bg-white/15" : ""}`}
                    >
                        {a.label.toUpperCase()}
                    </Link>
                    </DropdownMenuItem>
                );
                })}

              </DropdownMenuContent>
            </DropdownMenu>
          </nav>
        </div>
      </div>
    </header>
    )
}