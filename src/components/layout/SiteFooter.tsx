import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Facebook,
  Twitter,
    Linkedin,
    Instagram,
    Globe,
} from "lucide-react";
import { MapPin, Mail, Phone } from "lucide-react";

export default function SiteFooter(){
    return(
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
    )
}