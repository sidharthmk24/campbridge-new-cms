"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

const navItems = [
  { name: "Dashboard", href: "/" },
  { name: "Notice Board", href: "/notice-board" },
  { name: "Gallery", href: "/gallery" },
  { name: "Student Achievement", href: "/student-achievement" },
  { name: "Testimonials", href: "/testimonials" },
  { name: "Admission Enquiries", href: "/admission-enquiries" },
  { name: "Leadership Showcase", href: "/leadership-showcase" },
  { name: "Faculty Showcase", href: "/faculty-showcase" },
];

export function SidebarNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
      router.refresh();
    } catch {
      setLoggingOut(false);
    }
  }

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`block py-2.5 rounded-lg text-sm transition-all ${
                isActive
                  ? "bg-gradient-to-r from-red-50 to-orange-50 text-[#E31C22] font-semibold px-4 border-l-4 border-[#E31C22]"
                  : "font-medium text-slate-700 hover:bg-gradient-to-r hover:from-red-50 hover:to-orange-50 hover:text-[#E31C22] px-4"
              }`}
            >
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-4 pb-6 pt-2 border-t border-slate-100">
        <button
          id="logout-btn"
          onClick={handleLogout}
          disabled={loggingOut}
          className="w-full flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm font-medium text-slate-500 hover:bg-red-50 hover:text-[#E31C22] transition-all disabled:opacity-60 disabled:cursor-not-allowed group"
        >
          {loggingOut ? (
            <svg className="animate-spin" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M21 12a9 9 0 1 1-6.219-8.56" />
            </svg>
          ) : (
            <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="group-hover:translate-x-0.5 transition-transform">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          )}
          {loggingOut ? "Signing out…" : "Sign Out"}
        </button>
      </div>
    </div>
  );
}
