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
  Mail,
  Globe,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
} from "lucide-react";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";

type Article = {
  title: string;
  authors: string[];
  pages: string;
  abstractViews: number;
  doi: string;
  pdfDownloads: number;
};

const articles: Article[] = [
  {
    title:
      "Enhancing Collaborative Teaching Through Developing Website-Based Learning Materials for Lecturers at Makassar Aviation Polytechnic",
    authors: [
      "Sukarnoto",
      "Moch. Rifai",
      "Ahmad Fudholi",
      "Rusman Rusman",
      "Heru Prasetyo",
      "Fachrurrazi Burhanuddin",
    ],
    pages: "1–12",
    abstractViews: 165,
    doi: "10.21831/elinvo.v10i1.77716",
    pdfDownloads: 107,
  },
  {
    title:
      "Developing the Integrated Control Systems Media for Enhancing the Electrification Competency of Electric Railway Drive",
    authors: ["Rizqi Ervani"],
    pages: "13–29",
    abstractViews: 105,
    doi: "10.21831/elinvo.v10i1.78039",
    pdfDownloads: 85,
  },
  {
    title:
      "Solar-Powered Organic Leaves Waste Shredder Machine with IoT-Based Monitoring Integration",
    authors: [
      "Isa Hafidz",
      "Gilbert Wednestwo Samuel",
      "Christian Jose Anto Kurniawan",
      "Hernadimas Alfattah",
      "Rifki Dwi Putranto",
    ],
    pages: "30–43",
    abstractViews: 286,
    doi: "10.21831/elinvo.v10i1.82364",
    pdfDownloads: 180,
  },
];

function CurrentIssue() {
  return (
    <Card>
      <CardHeader className="space-y-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-semibold">
            Current Issue
          </CardTitle>
          <Badge variant="outline" className="text-[10px]">
            Vol. 10 No. 1 · 2025
          </Badge>
        </div>
        <div className="text-[11px] text-muted-foreground">
          PUBLISHED: 2025-06-24
        </div>
        <div className="text-[11px] text-muted-foreground">
          DOI: 10.21831/elinvo.v10i1
        </div>
        <Separator />
        <div className="flex items-center gap-2 pt-1 text-xs text-muted-foreground">
          <BookOpen className="h-3 w-3" />
          <span className="font-medium text-foreground">Articles</span>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {articles.map((article) => (
          <div
            key={article.doi}
            className="rounded-md border bg-card/60 p-3 text-xs shadow-sm space-y-2"
          >
            {/* BARIS ATAS: judul + pages badge */}
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <Button
                  variant="link"
                  className="h-auto p-0 text-left w-full block group"
                >
                  <span
                    className="text-[13px] font-semibold leading-snug text-sky-700 group-hover:underline inline-block max-w-full"
                    style={{
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}
                  >
                    {article.title}
                  </span>
                </Button>
                <p
                  className="mt-1 text-[11px] text-muted-foreground"
                  style={{
                    display: '-webkit-box',
                    WebkitLineClamp: 1,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}
                >
                  {article.authors.join(", ")}
                </p>
              </div>

              <Badge
                variant="outline"
                className="shrink-0 text-[10px] leading-none"
              >
                {article.pages}
              </Badge>
            </div>

            {/* BARIS TENGAH: views + downloads */}
            <div className="flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground">
              <div className="flex items-center gap-1">
                <FileText className="h-3 w-3" />
                <span>Abstract views: {article.abstractViews}</span>
              </div>
              <div className="flex items-center gap-1">
                <BarChart3 className="h-3 w-3" />
                <span>PDF downloads: {article.pdfDownloads}</span>
              </div>
            </div>

            {/* DOI */}
            <div className="text-[11px]">
              DOI:{" "}
              <Button
                variant="link"
                className="h-auto p-0 break-all font-medium text-sky-700 hover:underline"
              >
                {article.doi}
              </Button>
            </div>

            {/* BARIS BAWAH: citations + PDF button */}
            <div className="flex items-center justify-between gap-2 pt-1">
              <Badge
                variant="outline"
                className="text-[10px] font-normal text-muted-foreground"
              >
                Citations: 0
              </Badge>
              <Button
                size="sm"
                className="h-7 gap-1 rounded-full px-3 text-[11px]"
              >
                <Download className="h-3 w-3" />
                PDF
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export default function CurrentPage() {
  return (
    <>
      <CurrentIssue />
    </>
  );
}