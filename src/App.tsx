import { Routes, Route } from "react-router-dom";

import LandingPage from "@/pages/LandingPage";
import DashboardPage from "@/pages/DashboardPage";
import UsersPage from "@/pages/UserPage";
import CurrentPage from "./pages/CurrentPage";
import ArchivesPage from "./pages/ArchivesPage";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Routes>
        {/* Landing page jurnal */}
        <Route path="/" element={<LandingPage />} />

        {/* Current Page */}
        <Route path="/current" element={<CurrentPage />} />

        {/* Archives Page */}
        <Route path="/archives" element={<ArchivesPage />} />

        {/* Halaman dashboard lama (TweakDash style) */}
        <Route path="/dashboard" element={<DashboardPage />} />

        {/* Halaman users */}
        <Route path="/usersA" element={<UsersPage />} />
      </Routes>
    </div>
  );
}
