"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { TrendingDown, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/en" },
  { label: "Features", href: "/en/features" },
  { label: "How it works", href: "/en/how-it-works" },
  { label: "Pricing", href: "/en/pricing" },
];

export function MarketingNav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 glass border-b border-white/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <NextLink href="/en" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 gradient-primary rounded-xl flex items-center justify-center">
            <TrendingDown className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-black tracking-tight text-slate-900">FinanceFlow</span>
        </NextLink>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map(({ label, href }) => {
            const isActive = pathname === href || (href !== "/en" && pathname.startsWith(href));
            return (
              <NextLink
                key={href}
                href={href}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-indigo-50 text-indigo-700 font-semibold"
                    : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                {label}
              </NextLink>
            );
          })}
        </div>

        {/* Desktop CTA & Options */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2 border-r border-slate-200 pr-4">
            <select className="bg-transparent text-sm font-medium text-slate-600 outline-none cursor-pointer">
              <option value="en">EN</option>
              <option value="ru">RU</option>
              <option value="uk">UK</option>
              <option value="pl">PL</option>
            </select>
            <select className="bg-transparent text-sm font-medium text-slate-600 outline-none cursor-pointer">
              <option value="usd">USD ($)</option>
              <option value="eur">EUR (€)</option>
              <option value="uah">UAH (₴)</option>
            </select>
          </div>
          <div className="flex items-center gap-3">
            <NextLink
              href="/en/auth/login"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-2 transition-colors"
            >
              Sign in
            </NextLink>
            <NextLink
              href="/en/auth/register"
              className="text-sm font-bold text-white gradient-primary px-5 py-2.5 rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-indigo-500/30"
            >
              Start Free Trial
            </NextLink>
          </div>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-slate-600 rounded-xl hover:bg-slate-100 transition-colors"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-1">
          {navLinks.map(({ label, href }) => {
            const isActive = pathname === href || (href !== "/en" && pathname.startsWith(href));
            return (
              <NextLink
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive ? "bg-indigo-50 text-indigo-700 font-semibold" : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                {label}
              </NextLink>
            );
          })}
          <div className="pt-3 border-t border-slate-100 space-y-2 mt-2">
            <div className="flex items-center gap-4 py-2 px-2 border-b border-slate-50 mb-2">
              <select className="bg-transparent text-sm font-medium text-slate-600 outline-none w-1/2">
                <option value="en">English</option>
                <option value="ru">Русский</option>
                <option value="uk">Українська</option>
                <option value="pl">Polski</option>
              </select>
              <select className="bg-transparent text-sm font-medium text-slate-600 outline-none w-1/2">
                <option value="usd">USD ($)</option>
                <option value="eur">EUR (€)</option>
                <option value="uah">UAH (₴)</option>
              </select>
            </div>
            <NextLink href="/en/auth/login" onClick={() => setMobileOpen(false)}
              className="block text-center py-2.5 text-slate-600 font-medium text-sm rounded-xl border border-slate-200">
              Sign in
            </NextLink>
            <NextLink href="/en/auth/register" onClick={() => setMobileOpen(false)}
              className="block text-center py-3 text-white gradient-primary rounded-xl font-bold text-sm">
              Start Free Trial
            </NextLink>
          </div>
        </div>
      )}
    </nav>
  );
}
