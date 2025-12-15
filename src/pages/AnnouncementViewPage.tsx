import { useParams, Link, useLocation } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Calendar,
  Mail,
  Globe,
  FileText,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

const announcements = [
  {
    id: "new-article-publication-fee",
    title: "New Article Publication Fee",
    date: "2024-08-16",
    content:
      "Starting with the November 2024 edition, Jurnal Elinvo is changing the Article Publication Fee to 2,000,000 (IDR) to cover publications costs.",
  },
  {
    id: "new-elinvo-journal-template",
    title: "New elinvo journal template",
    date: "2024-04-04",
    content:
      "To all authors, Commencing with the May 2024 edition, Elinvo Journal proudly unveils a fresh template, readily available for download on our website.",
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
                  Sleman
                  <br />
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
                <Link
                  to="/about"
                  className="hover:text-sky-700 hover:underline"
                >
                  About the Journal
                </Link>
              </li>
              <li>
                <Link
                  to="/archives"
                  className="hover:text-sky-700 hover:underline"
                >
                  Archives
                </Link>
              </li>
              <li>
                <Link
                  to="/submission"
                  className="hover:text-sky-700 hover:underline"
                >
                  Submission Guidelines
                </Link>
              </li>
              <li>
                <Link
                  to="/editorial-team"
                  className="hover:text-sky-700 hover:underline"
                >
                  Editorial Team
                </Link>
              </li>
              <li>
                <Link
                  to="/reviewers"
                  className="hover:text-sky-700 hover:underline"
                >
                  Reviewers
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolom 4: Indexing */}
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
            <Link
              to="/privacy-policy"
              className="text-muted-foreground hover:text-sky-700 hover:underline"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-muted-foreground hover:text-sky-700 hover:underline"
            >
              Terms of Service
            </Link>
            <Link
              to="/ethics"
              className="text-muted-foreground hover:text-sky-700 hover:underline"
            >
              Publication Ethics
            </Link>
            <Link
              to="/sitemap"
              className="text-muted-foreground hover:text-sky-700 hover:underline"
            >
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function AnnouncementViewPage() {
  const { id } = useParams();
  const announcement = announcements.find((x) => x.id === id);

  return (
    <div className="flex min-h-screen flex-col bg-muted/30 text-foreground">
      <Hero />

      <main className="flex-1">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-[minmax(0,2.4fr)_minmax(0,1.2fr)]">
          {/* LEFT */}
          <div className="space-y-6">
            {!announcement ? (
              <Card>
                <CardHeader className="space-y-2">
                  <CardTitle className="text-base font-semibold">
                    Announcement not found
                  </CardTitle>
                  <div className="text-xs text-muted-foreground">
                    URL id: <span className="font-mono">{id}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline">
                    <Link to="/announcements">
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      Back to Announcements
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardHeader className="space-y-3">
                  <div>
                    <Button asChild variant="ghost" className="h-8 px-0">
                      <Link to="/announcements">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back
                      </Link>
                    </Button>
                  </div>

                  <CardTitle className="text-3xl font-bold tracking-tight">
                    {announcement.title}
                  </CardTitle>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{announcement.date}</span>
                  </div>

                  <Separator />
                </CardHeader>

                <CardContent className="space-y-4 text-sm leading-relaxed text-muted-foreground">
                  <p className="text-foreground/90">To all authors,</p>
                  <p>{announcement.content}</p>

                  <div className="pt-2">
                    <Button asChild variant="link" className="h-auto px-0 text-sky-700">
                      <Link to="/announcements">
                        Back to list <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* RIGHT */}
          <RightSidebar />
        </div>
      </main>

      <Footer />
    </div>
  );
}
