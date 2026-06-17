import { SidebarNav } from "@/components/SidebarNav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="cms-dashboard flex text-zinc-900 bg-slate-50 min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shadow-sm z-10 min-h-screen">
        <div className="p-6 pb-4 border-b border-slate-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#E31C22] to-[#F58220]"></div>
          <h2 className="text-2xl font-bold tracking-tight text-[#1E2E46]">Cambridge</h2>
          <p className="text-xs text-[#E31C22] uppercase tracking-wider font-bold mt-1">CMS Dashboard</p>
        </div>
        <SidebarNav />
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen">
        {children}
      </main>
    </div>
  );
}
