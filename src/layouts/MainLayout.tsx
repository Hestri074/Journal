import { Outlet } from "react-router-dom";
import SiteHeader from "../components/layout/SiteHeader";
import SiteFooter from "../components/layout/SiteFooter";
import RightSidebar from "../components/layout/RightSideBar";

export default function MainLayout(){
    return (
    <div className="flex min-h-screen flex-col bg-muted/30 text-foreground">
      <SiteHeader />

      <main className="flex-1">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-[minmax(0,2.4fr)_minmax(0,1.2fr)]">
          <div className="space-y-6">
            <Outlet /> {/* halaman aktif */}
          </div>

          <RightSidebar />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}