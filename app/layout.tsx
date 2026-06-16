import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { SidebarNav } from "@/components/SidebarNav";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Cambridge CMS",
  description: "Content Management System for Cambridge",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex text-zinc-900 bg-slate-50 font-sans">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shadow-sm z-10">
          <div className="p-6 pb-4 border-b border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#E31C22] to-[#F58220]"></div>
            <h2 className="text-2xl font-bold tracking-tight font-display text-[#1E2E46]">Cambridge</h2>
            <p className="text-xs text-[#E31C22] uppercase tracking-wider font-bold mt-1">CMS Dashboard</p>
          </div>
          <SidebarNav />
        </aside>
        
        {/* Main Content */}
        <main className="flex-1 flex flex-col min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
