"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton } from "@clerk/nextjs";

const NAV = [
  { href: "/admin",           icon: "📊", label: "Dashboard" },
  { href: "/admin/cars",      icon: "🚗", label: "Cars" },
  { href: "/admin/bookings",  icon: "📋", label: "Bookings" },
  { href: "/admin/calendar",  icon: "📅", label: "Calendar" },
  { href: "/admin/coupons",   icon: "🏷️", label: "Coupons" },
  { href: "/admin/customers", icon: "👥", label: "Customers" },
  { href: "/",                icon: "🌐", label: "View Site" },
];

export default function AdminSidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const SidebarContent = () => (
    <>
      <div className="p-6 border-b border-gray-700">
        <h1 className="text-xl font-black text-white">CarRent SL</h1>
        <p className="text-xs text-gray-400 mt-1">Admin Panel</p>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {NAV.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition font-semibold text-sm ${
                active
                  ? "bg-blue-600 text-white"
                  : "text-gray-300 hover:bg-gray-800 hover:text-white"
              }`}
            >
              <span>{item.icon}</span> {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-700 flex items-center gap-3">
        <UserButton afterSignOutUrl="/admin/sign-in" />
        <span className="text-sm text-gray-400">Admin</span>
      </div>
    </>
  );

  return (
    <>
      {/* ── Mobile top bar (visible < lg) ── */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-gray-900 text-white flex items-center justify-between px-4 py-3 shadow-lg">
        <span className="text-lg font-black">
          <span className="text-blue-400">CarRent</span> SL
        </span>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-400 font-semibold">Admin</span>
          <button
            onClick={() => setOpen((o) => !o)}
            className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-800 hover:bg-gray-700 transition"
            aria-label="Toggle menu"
          >
            {open ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* ── Mobile drawer overlay ── */}
      {open && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-black/60 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
      )}

      {/* ── Mobile drawer panel ── */}
      <aside
        className={`lg:hidden fixed top-0 left-0 z-40 h-full w-64 bg-gray-900 text-white flex flex-col transform transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <SidebarContent />
      </aside>

      {/* ── Desktop sidebar (visible >= lg) ── */}
      <aside className="hidden lg:flex w-64 bg-gray-900 text-white flex-col fixed h-full">
        <SidebarContent />
      </aside>
    </>
  );
}
