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

        {/* ISSN + NAVBAR */}
        <div className="flex flex-1 flex-col items-start justify-end gap-3 md:items-end">
          {/* ISSN */}
          <div className="text-[11px] text-sky-100">
            <div>ISSN 2477-2399 (Online)</div>
            <div>ISSN 2580-6424 (Print)</div>
          </div>

          {/* Navbar */}
          <nav className="flex flex-wrap gap-2 text-xs">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;

              return (
                <Button
                  key={item.path}
                  asChild
                  size="sm"
                  variant={isActive ? "secondary" : "ghost"}
                  className={`h-7 rounded-full px-3 text-[11px] transition
                    text-white/90 hover:bg-white/20 hover:text-white
                    ${
                      isActive
                        ? "bg-white/25 text-white shadow-sm border border-white/40"
                        : ""
                    }`}
                >
                  <Link to={item.path}>{item.label.toUpperCase()}</Link>
                </Button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}

function AboutAndAnnouncements() {
  const [showFullAbout, setShowFullAbout] = useState(false);
  return (
    <div className="space-y-6">
      {/* About */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">
            About the Journal
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>
            <span className="font-semibold text-foreground">ThesisHub</span> is a
            comprehensive digital platform dedicated to publishing and
            disseminating academic research and scholarly journals. We provide
            researchers, academics, and students with a trusted space to share
            their work, connect with peers, and contribute to the global
            knowledge community.
          </p>

          {showFullAbout && (
            <>
              <p>
                Our mission is to democratize access to academic research by
                offering an open, transparent, and rigorous peer-review process.
                Whether you're publishing your first research paper or your
                hundredth, ThesisHub is designed to support your academic
                journey every step of the way.
              </p>

              <div>
                <p className="font-semibold text-foreground mb-2">
                  What We Offer:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>Streamlined submission and peer-review process</li>
                  <li>Open access to published research</li>
                  <li>DOI assignment for every published article</li>
                  <li>Global visibility and indexing</li>
                  <li>Collaboration tools for researchers worldwide</li>
                </ul>
              </div>

              <p className="pt-2">
                Join thousands of researchers who trust ThesisHub to share their
                groundbreaking discoveries with the world.
              </p>
            </>
          )}

          <Button
            variant="link"
            className="px-0 text-xs text-sky-600"
            onClick={() => setShowFullAbout(!showFullAbout)}
          >
            {showFullAbout ? "View less…" : "View more…"}
          </Button>
        </CardContent>
      </Card>

      {/* Announcements */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-semibold">
              Announcements
            </CardTitle>
            <Badge variant="outline" className="text-[10px]">
              Latest
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="space-y-1 text-xs text-muted-foreground">
            <div className="flex items-center gap-1 text-[11px] font-semibold text-sky-700">
              <Calendar className="h-3 w-3" />
              <span>New Article Publication Fee</span>
            </div>
            <div className="text-[11px]">2024-08-16</div>
            <p className="mt-1 text-[11px] leading-relaxed">
              Starting with the November 2024 edition, Jurnal Elinvo is changing
              the Article Publication Fee to{" "}
              <span className="font-semibold">2,000,000 IDR</span> to cover
              publication costs.
            </p>
            <Button variant="link" className="px-0 text-[11px] text-sky-600">
              Read more
            </Button>
          </div>

          <div className="space-y-1 text-xs text-muted-foreground">
            <div className="flex items-center gap-1 text-[11px] font-semibold text-sky-700">
              <Calendar className="h-3 w-3" />
              <span>New Elinvo Journal Template</span>
            </div>
            <div className="text-[11px]">2024-04-04</div>
            <p className="mt-1 text-[11px] leading-relaxed">
              Please download and use the latest journal template for
              submissions starting from 2024.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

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
          <Button variant="outline" className="flex justify-between">
            <span>Turnitin</span>
            <span className="text-[10px] text-muted-foreground">Plagiarism</span>
          </Button>
          <Button variant="outline" className="flex justify-between">
            <span>Mendeley</span>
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

// Komponen Footer
function Footer() {
  return (
    <footer className="mt-12 border-t bg-gradient-to-r from-sky-50 via-white to-indigo-50">
      <div className="mx-auto max-w-6xl px-4 py-8">
        {/* Bagian atas footer */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Kolom 1: Tentang */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white">
                TH
              </div>
              <div>
                <h3 className="font-bold text-sky-700">ThesisHub</h3>
                <p className="text-[10px] text-muted-foreground">
                  Jurnal Ilmiah
                </p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Platform publikasi akademik untuk penelitian di bidang Elektronika, 
              Informatika, dan Pendidikan Vokasi.
            </p>
            <div className="flex gap-2 pt-2">
              <Button variant="outline" size="icon" className="h-8 w-8">
                <Facebook className="h-3 w-3" />
              </Button>
              <Button variant="outline" size="icon" className="h-8 w-8">
                <Twitter className="h-3 w-3" />
              </Button>
              <Button variant="outline" size="icon" className="h-8 w-8">
                <Linkedin className="h-3 w-3" />
              </Button>
              <Button variant="outline" size="icon" className="h-8 w-8">
                <Instagram className="h-3 w-3" />
              </Button>
            </div>
          </div>

          {/* Kolom 2: Kontak */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold">Contact Us</h4>
            <div className="space-y-2 text-xs text-muted-foreground">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3 w-3 text-sky-600" />
                <span>
                  Sleman<br />
                  Yogyakarta 55281
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3 w-3 text-sky-600" />
                <span>journal@thesishub.ac.id</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3 w-3 text-sky-600" />
                <span>+62 xxx xxxxxx</span>
              </div>
            </div>
          </div>

          {/* Kolom 3: Tautan Cepat */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold">Quick Links</h4>
            <ul className="space-y-1 text-xs text-muted-foreground">
              <li>
                <Link to="/about" className="hover:text-sky-700 hover:underline">
                  About the Journal
                </Link>
              </li>
              <li>
                <Link to="/archives" className="hover:text-sky-700 hover:underline">
                  Archives
                </Link>
              </li>
              <li>
                <Link to="/submission" className="hover:text-sky-700 hover:underline">
                  Submission Guidelines
                </Link>
              </li>
              <li>
                <Link to="/editorial-team" className="hover:text-sky-700 hover:underline">
                  Editorial Team
                </Link>
              </li>
              <li>
                <Link to="/reviewers" className="hover:text-sky-700 hover:underline">
                  Reviewers
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolom 4: Indexing & Partner */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold">Indexed In</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Globe className="h-3 w-3 text-sky-600" />
                <span className="text-xs font-medium">Sinta (S2)</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-3 w-3 text-sky-600" />
                <span className="text-xs font-medium">DOAJ</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-3 w-3 text-sky-600" />
                <span className="text-xs font-medium">Google Scholar</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-3 w-3 text-sky-600" />
                <span className="text-xs font-medium">Crossref</span>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-6" />

        {/* Bagian bawah footer */}
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="text-center text-xs text-muted-foreground md:text-left">
            <p>
              © {new Date().getFullYear()} ThesisHub - Journal of Electronics, 
              Informatics, and Vocational Education. All rights reserved.
            </p>
            <p className="mt-1">
              ISSN 2477-2399 (Online) • ISSN 2580-6424 (Print)
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-xs">
            <Link to="/privacy-policy" className="text-muted-foreground hover:text-sky-700 hover:underline">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-muted-foreground hover:text-sky-700 hover:underline">
              Terms of Service
            </Link>
            <Link to="/ethics" className="text-muted-foreground hover:text-sky-700 hover:underline">
              Publication Ethics
            </Link>
            <Link to="/sitemap" className="text-muted-foreground hover:text-sky-700 hover:underline">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-muted/30 text-foreground">
      <Hero />
      <main className="flex-1">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-[minmax(0,2.4fr)_minmax(0,1.2fr)]">
          <div className="space-y-6">
            <AboutAndAnnouncements />
            <CurrentIssue />
          </div>
          <RightSidebar />
        </div>
      </main>
      <Footer />
    </div>
  );
}