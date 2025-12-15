import { Routes, Route } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";

import LandingPage from "@/pages/LandingPage";
import CurrentPage from "@/pages/CurrentPage";
import ArchivesPage from "@/pages/ArchivesPage";
import AnnouncementsPage from "@/pages/AnnouncementsPage";
import AnnouncementViewPage from "@/pages/AnnouncementViewPage";

export default function App() {
  return (
    <Routes>
      {/* ROUTE DENGAN LAYOUT */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/current" element={<CurrentPage />} />
        <Route path="/archives" element={<ArchivesPage />} />
        <Route path="/announcements" element={<AnnouncementsPage />} />
        <Route path="/announcement/view/:id" element={<AnnouncementViewPage />} />
      </Route>
    </Routes>
  );
}
