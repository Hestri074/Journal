import { Link, useLocation } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Calendar,
  Download,
  FileText,
  BarChart3,
  BookOpen,
} from "lucide-react";
import { useState } from "react";

type Article = {
  title: string;
  authors: string[];
  pages: string;
  abstractViews: number;
  doi: string;
  pdfDownloads: number;
};

function Hero() {
  const location = useLocation();

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Current", path: "/current" },
    { label: "Archives", path: "/archives" },
    { label: "Announcements", path: "/announcements" },
    { label: "About", path: "/about" },
  ];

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
          <nav className="flex flex-wrap gap-2 text-xs">
            {navItems.map((item) => (
              <Link key={item.path} to={item.path}>
                <Button
                  variant={location.pathname === item.path ? "secondary" : "ghost"}
                  size="sm"
                  className="h-7 rounded-full px-3 text-[11px] text-white/90 hover:bg-white/20 hover:text-white"
                >
                  {item.label.toUpperCase()}
                </Button>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}

function RightSidebar() {
  return (
    <div className="space-y-4">
      {/* Quick journal info */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">
            Journal Overview
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-xs text-muted-foreground">
          <div className="flex items-center justify-between">
            <span>Impact (dummy)</span>
            <span className="font-semibold text-foreground">2.15</span>
          </div>
          <div className="flex items-center justify-between">
            <span>H-index (dummy)</span>
            <span className="font-semibold text-foreground">18</span>
          </div>
          <Separator />
          <p className="text-[11px]">
            Indexed in Sinta, DOAJ, and other international databases (contoh
            saja, nanti bisa disesuaikan).
          </p>
        </CardContent>
      </Card>

      {/* Tools */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">Tools</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2 text-xs">
          <Button variant="outline" className="justify-between">
            Turnitin
            <span className="text-[10px] text-muted-foreground">Plagiarism</span>
          </Button>
          <Button variant="outline" className="justify-between">
            Mendeley
            <span className="text-[10px] text-muted-foreground">
              Reference Manager
            </span>
          </Button>
        </CardContent>
      </Card>

      {/* Template & stats */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">
            Journal Template
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-xs">
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-center gap-2"
          >
            <FileText className="h-3 w-3" />
            DOC Download Template
          </Button>
          <Separator />
          <div>
            <div className="text-[11px] font-semibold text-muted-foreground">
              Page Stats
            </div>
            <div className="mt-1 inline-block rounded bg-black px-2 py-1 font-mono text-[11px] text-lime-400">
              00539861
            </div>
            <div>
              <Button
                variant="link"
                className="h-auto px-0 text-[11px] text-sky-600"
              >
                View my stats
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Keywords */}
      <Card>
        <CardHeader className="pb-1">
          <CardTitle className="text-sm font-semibold">Keywords</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-1">
          {[
            "electronics",
            "informatics",
            "IoT",
            "learning media",
            "vocational",
            "web-based",
            "renewable energy",
            "sensor",
            "education",
          ].map((kw) => (
            <Badge
              key={kw}
              variant="outline"
              className="rounded-full text-[10px] font-normal"
            >
              {kw}
            </Badge>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

export default function CurrentPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Hero />
      <div className="mx-auto max-w-6xl px-4 py-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
          {/* Main content */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Current Issue</h2>
            <p className="text-muted-foreground">
              Content will be displayed here...
            </p>
          </div>
          
          {/* Sidebar */}
          <aside>
            <RightSidebar />
          </aside>
        </div>
      </div>
    </div>
  );
}