"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import LanguageSwitcher from './LanguageSwitcher';

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/bookings", label: "My Bookings" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm shadow-sm sticky top-0 z-50 border-b border-gray-100 dark:border-gray-800">
      {/* Desktop bar */}
      <div className="flex justify-between items-center px-4 sm:px-6 py-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link href="/">
            <h1 className="text-xl font-black cursor-pointer">
              <span className="text-blue-600">CarRent</span> SL
            </h1>
          </Link>
        </div>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center space-x-8 font-medium">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition text-sm font-semibold">
              {l.label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center gap-2">
            <LanguageSwitcher />
          </div>
          <ThemeToggle />
          <Link href="/admin" className="hidden sm:block text-sm text-gray-400 dark:text-gray-500 font-semibold hover:text-blue-600 transition">Admin</Link>
          <Link href="/" className="hidden sm:block bg-blue-600 text-white px-4 py-2 rounded-xl font-bold hover:bg-blue-700 transition shadow-sm text-sm">
            Browse Cars
          </Link>
          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="md:hidden flex flex-col justify-center items-center w-9 h-9 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              /* X icon */
              <svg className="w-5 h-5 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              /* Hamburger icon */
              <svg className="w-5 h-5 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 px-4 pb-4 pt-2 space-y-1">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 rounded-xl text-gray-700 dark:text-gray-300 font-semibold hover:bg-blue-50 dark:hover:bg-gray-800 hover:text-blue-600 transition text-sm"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/admin"
            onClick={() => setMobileOpen(false)}
            className="block px-4 py-3 rounded-xl text-gray-500 dark:text-gray-400 font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition text-sm"
          >
            Admin Panel
          </Link>
          <div className="pt-2 flex flex-wrap items-center gap-3 px-2">
            <LanguageSwitcher />
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="bg-blue-600 text-white px-4 py-2 rounded-xl font-bold hover:bg-blue-700 transition text-sm"
            >
              Browse Cars
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
