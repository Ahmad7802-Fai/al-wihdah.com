// components/dashboard/dashboard-shell.tsx

import DashboardSidebar from "./dashboard-sidebar";
import DashboardTopbar from "./dashboard-topbar";
import DashboardMobileNav from "./dashboard-mobile-nav";

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <main className="min-h-screen bg-[#F7FBF8]">

      <DashboardSidebar />

      <section className="lg:ml-[220px]">

        <DashboardTopbar />

        <div className="p-4 pb-24 sm:p-5 lg:p-7">

          {children}

        </div>

      </section>

      <DashboardMobileNav />

    </main>
  );
}