"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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

  return (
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
  );
}
