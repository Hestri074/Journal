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
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";

type Issue = {
  id: string;
  monthTitle: string;
  volume: string;
  availableSince?: string;
  description?: string;
  flags?: string[]; // pakai emoji bendera
  hasCover?: boolean;
};

const issues: Issue[] = [
  {
    id: "2025-05",
    monthTitle: "May 2025 (In Press)",
    volume: "Vol. 10 No. 1 (2025)",
  },
  {
    id: "2024-11",
    monthTitle: "November 2024",
    volume: "Vol. 9 No. 2 (2024)",
    availableSince: "2 December 2024",
    description:
      "All articles in this issue (15 original research articles) were authored/co-authored by 58 authors from 17 affiliations and seven countries (Indonesia, Taiwan, Nigeria, Philippines, Thailand, Germany, and Australia).",
    flags: ["ID", "TW", "MY", "PH", "TH", "DE", "AU"]
  },
  {
    id: "2024-05",
    monthTitle: "Mei 2024",
    volume: "Vol. 9 No. 1 (2024)",
    availableSince: "5 June 2024",
    description:
      "All articles in this issue (15 original research articles) were authored/co-authored by 59 authors from 21 affiliations and six countries (Indonesia, Austria, Philippines, Malaysia, Thailand, and Madagascar).",
    flags: ["ID", "TW", "MY", "PH", "TH", "DE", "AU"]

  },
  {
    id: "2023-05",
    monthTitle: "Mei 2023",
    volume: "Vol. 8 No. 1 (2023)",
    availableSince: "30 May 2023",
    description:
      "All articles in this issue (17 original research articles) were authored/co-authored by 67 authors from 15 affiliations and four countries (Indonesia, Malaysia, China, and Taiwan).",
    flags: ["ID", "TW", "MY", "PH", "TH", "DE", "AU"]
  },
  {
    id: "2022-11",
    monthTitle: "November 2022",
    volume: "Vol. 7 No. 2 (2022)",
    hasCover: true,
  },
];

const COUNTRY_FLAGS: Record<string, { name: string; src: string }> = {
  ID: { name: "Indonesia", src: "/flags/id.svg" },
  TW: { name: "Taiwan", src: "/flags/tw.svg" },
  MY: { name: "Malaysia", src: "/flags/my.svg" },
  PH: { name: "Philippines", src: "/flags/ph.svg" },
  TH: { name: "Thailand", src: "/flags/th.svg" },
  DE: { name: "Germany", src: "/flags/de.svg" },
  AU: { name: "Australia", src: "/flags/au.svg" },
  AT: { name: "Austria", src: "/flags/at.svg" },
  CN: { name: "China", src: "/flags/cn.svg" },
  MG: { name: "Madagascar", src: "/flags/mg.svg" },
};

function Archives() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold">
          Archives
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm text-muted-foreground">
        {issues.map((issue) =>
          issue.hasCover ? ( 
            <div
              key={issue.id}
              className="grid gap-4 pt-4 md:grid-cols-[200px,minmax(0,1fr)]"
            >
              <div className="flex items-start justify-center">
                {/* Placeholder cover*/}
                <div className="aspect-[3/4] w-40 rounded-md bg-gradient-to-br from-blue-700 via-indigo-600 to-amber-400 shadow-md" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-sky-700">
                  {issue.monthTitle}
                </h3>
                <p className="text-xs text-muted-foreground">{issue.volume}</p>
              </div>
            </div>
          ) : (
            // layout normal (May 2025, Nov 2024, Mei 2024, Mei 2023)
            <div key={issue.id} className="space-y-2">
              <div>
                <h3 className="text-sm font-semibold text-sky-700">
                  {issue.monthTitle}
                </h3>
                <p className="text-xs text-muted-foreground">{issue.volume}</p>
              </div>

              {issue.availableSince && (
                <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  <span>
                    This issue has been available online since{" "}
                    <span className="font-semibold">{issue.availableSince}</span>
                    .
                  </span>
                </div>
              )}

              {issue.description && (
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {issue.description}
                </p>
              )}

             {issue.flags && issue.flags.length > 0 && (
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {issue.flags.map((code) => {
                  const flag = COUNTRY_FLAGS[code];
                  if (!flag) return null;

                  return (
                    <div
                      key={code}
                      title={flag.name}
                      className="flex items-center"
                    >
                      <img
                        src={flag.src}
                        alt={flag.name}
                        className="h-4 w-6 rounded-sm border border-border object-cover"
                      />
                    </div>
                  );
                })}
              </div>
            )}


              <Separator className="mt-4" />
            </div>
          )
        )}
      </CardContent>
    </Card>
  );
}

export default function ArchivesPage() {
  return (
    <>
      <Archives />
    </>
  );
}
