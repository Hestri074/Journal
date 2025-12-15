import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FileText } from "lucide-react";

export default function RightSidebar(){
    return(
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
    )
}