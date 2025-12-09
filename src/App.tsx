import DashboardPage from "@/pages/DashboardPage";
import UsersPage from "@/pages/UserPage";
import { Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/users" element={<UsersPage />} />
        {/* nanti bisa tambah /reports, /settings, dll */}
      </Routes>
    </div>
  );
}
