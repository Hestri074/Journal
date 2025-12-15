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
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";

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

export default function AnnouncementViewPage() {
  const { id } = useParams();
  const announcement = announcements.find((x) => x.id === id);

  return (
    <div className="flex min-h-screen flex-col bg-muted/30 text-foreground">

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
        </div>
      </main>
    </div>
  );
}
