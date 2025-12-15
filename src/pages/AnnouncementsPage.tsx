import { Link, useLocation } from "react-router-dom";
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
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";

type Announcement = {
  id: string;     // slug / kode unik
  title: string;
  date: string;
  excerpt: string;
};

const announcements: Announcement[] = [
  {
    id: "new-article-publication-fee",
    title: "New Article Publication Fee",
    date: "2024-08-16",
    excerpt:
      "Starting with the November 2024 edition, Jurnal Elinvo is changing the Article Publication Fee to 2,000,000 (IDR) to cover publications costs.",
  },
  {
    id: "new-elinvo-journal-template",
    title: "New elinvo journal template",
    date: "2024-04-04",
    excerpt:
      "To all authors, Commencing with the May 2024 edition, Elinvo Journal proudly unveils a fresh template, readily available for download on our website.",
  },
];

function Announcements() {
  return (
    <div className="space-y-4">
      {/* Title besar seperti gambar */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Announcements</h2>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="space-y-10">
            {announcements.map((a, idx) => (
              <div key={a.id} className="space-y-3">
                {/* Judul item */}
                <h3 className="text-base font-semibold text-sky-700">
                  {a.title}
                </h3>

                {/* Tanggal */}
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4 text-amber-500" />
                  <span>{a.date}</span>
                </div>

                {/* Deskripsi */}
                <p className="max-w-4xl text-sm leading-relaxed text-foreground/90">
                  {a.excerpt}{" "}
                  <Button
                    asChild
                    variant="link"
                    className="h-auto px-0 font-semibold text-sky-700"
                  >
                    <Link to={`/announcement/view/${a.id}`}>
                        READ MORE
                    </Link>

                  </Button>
                </p>

                {/* Separator antar item */}
                {idx !== announcements.length - 1 && (
                  <Separator className="mt-8" />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}   

export default function AnnouncementsPage(){
    return (
      <>
        <Announcements />
      </>
    )

}