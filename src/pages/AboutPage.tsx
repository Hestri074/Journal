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
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuContent,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

const aboutItems = [
  { label: "ABOUT THE JOURNAL", path: "/about" },
  { label: "SUBMISSIONS", path: "/submissions" },
  { label: "EDITORIAL TEAM", path: "/editorial-team" },
  { label: "PRIVACY STATEMENT", path: "/privacy-policy" },
  { label: "CONTACT", path: "/contact" },
];

export default function AboutPage() {
  return <div>About Page</div>;
}