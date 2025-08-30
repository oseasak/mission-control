"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Menu,
  Sun,
  Moon,
  Bell,
  Search as SearchIcon,
  User,
  LogOut,
  Home,
  ClipboardList,
  Activity,
  Settings,
} from "lucide-react";

/**
 * app/layout.tsx
 * ----------------
 * A polished, production-minded layout for the Mission Control app.
 * - Client component (keeps the header/sidebar interactive)
 * - Responsive sidebar (collapsible & mobile drawer)
 * - Header with search, notifications, user menu, and theme toggle
 * - Lightweight "AppProviders" placeholder where you should mount your UIProvider / Redux Provider / SessionProvider
 *
 * Requirements: Tailwind CSS (configured), lucide-react installed.
 *
 * How to use: copy this file into /app/layout.tsx (replace any existing), then adapt imports for your Providers.
 */

type RootLayoutProps = { children: React.ReactNode };

const NAV = [
  { label: "Dashboard", href: "/", icon: Home },
  { label: "Missions", href: "/missions", icon: ClipboardList },
  { label: "Activity", href: "/activity", icon: Activity },
  { label: "Admin", href: "/admin", icon: Settings },
];

function AppProviders({ children }: { children: React.ReactNode }) {
  // TODO: Replace this placeholder with your actual providers when available:
  // return (
  //   <SessionProvider session={session}>
  //     <Provider store={store}>
  //       <UIProvider>{children}</UIProvider>
  //     </Provider>
  //   </SessionProvider>
  // );
  return <>{children}</>;
}

export default function RootLayout({ children }: RootLayoutProps) {
  // UI state
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    try {
      if (typeof window === "undefined") return "light";
      return (localStorage.getItem("theme") as "light" | "dark") || "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }, [theme]);

  // small helper: toggle and persist sidebar collapsed state locally
  useEffect(() => {
    try {
      const v = localStorage.getItem("mc:sidebarCollapsed");
      if (v !== null) setSidebarCollapsed(v === "1");
    } catch {}
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem("mc:sidebarCollapsed", sidebarCollapsed ? "1" : "0");
    } catch {}
  }, [sidebarCollapsed]);

  return (
    <html lang="en">
      <body className="bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 min-h-screen">
        <AppProviders>
          <div className="flex h-screen w-full">
            {/* Sidebar */}
            <aside
              className={bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 transition-all duration-150 ease-in-out flex-shrink-0 z-20 ${
                sidebarCollapsed ? "w-20" : "w-64"
              }}
            >
              <div className="flex h-full flex-col">
                <div className="flex items-center gap-3 px-4 py-4 border-b border-slate-100 dark:border-slate-700">
                  <button
                    aria-label="Toggle sidebar"
                    onClick={() => setSidebarCollapsed((s) => !s)}
                    className="rounded-md p-2 hover:bg-slate-100 dark:hover:bg-slate-700"
                  >
                    <Menu className="h-5 w-5" />
                  </button>

                  <Link href="/" className="flex items-center gap-3">
                    <div className="relative h-8 w-8 rounded-md bg-gradient-to-br from-indigo-600 to-violet-500 flex items-center justify-center text-white font-semibold">
                      MC
                    </div>
                    {!sidebarCollapsed && (
                      <div>
                        <h1 className="text-sm font-semibold leading-none">Mission Control</h1>
                        <p className="text-xs text-slate-500 dark:text-slate-400 -mt-0.5">Operations Dashboard</p>
                      </div>
                    )}
                  </Link>
                </div>

                <nav className="flex-1 overflow-y-auto py-6 px-2">
                  <ul className="space-y-1">
                    {NAV.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={group flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors ${
                            sidebarCollapsed ? "justify-center" : ""
                          }}
                        >
                          <item.icon className="h-5 w-5 text-slate-600 dark:text-slate-300" />
                          {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="px-3 py-4 border-t border-slate-100 dark:border-slate-700">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-md bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200">U</div>
                    {!sidebarCollapsed && (
                      <div className="flex-1">
                        <div className="text-sm font-medium">Operator</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">You are online</div>
                      </div>
                    )}
                    <button
                      aria-label="Collapse sidebar"
                      className="p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700"
                      onClick={() => setSidebarCollapsed((s) => !s)}
                    >
                      <Menu className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main area */}
            <div className="flex-1 flex flex-col overflow-hidden">
              {/* Header */}
              <header className="flex items-center justify-between gap-4 px-6 py-3 border-b border-slate-200 dark:border-slate-700 bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  {/* Mobile menu button */}
                  <button
                    className="md:hidden p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700"
                    onClick={() => setMobileOpen(true)}
                    aria-label="Open menu"
                  >
                    <Menu className="h-5 w-5" />
                  </button>

                  {/* Search */}
                  <div className="relative">
                    <label htmlFor="search" className="sr-only">Search missions</label>
                    <div className="flex items-center gap-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 shadow-sm">
                      <SearchIcon className="h-4 w-4 text-slate-400" />
                      <input
                        id="search"
                        placeholder="Search missions, users, reports..."
                        className="w-64 bg-transparent text-sm placeholder:text-slate-400 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {/* Theme toggle */}
                  <button
                    onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
                    aria-label="Toggle theme"
                    className="p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700"
                    title="Toggle theme"
                  >
                    {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                  </button>

                  {/* Notifications */}
                  <div className="relative">
                    <button
                      aria-label="Notifications"
                      className="p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700"
                    >
                      <Bell className="h-5 w-5" />
                    </button>
                    <span className="absolute -top-0.5 -right-0.5 inline-flex h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white dark:ring-slate-900" />
                  </div>

                  {/* User menu (simple) */}
                  <div className="relative">
                    <button className="flex items-center gap-2 rounded-md px-2 py-1 hover:bg-slate-100 dark:hover:bg-slate-700">
                      <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-600 to-violet-500 flex items-center justify-center text-white">U</div>
                      <div className="hidden md:block text-left">
                        <div className="text-sm font-medium">Operator</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">operator@example.com</div>
                      </div>
                    </button>
                  </div>
                </div>
              </header>

              {/* Content */}
              <main className="flex-1 overflow-auto p-6">{children}</main>
            </div>

            {/* Mobile drawer (simple overlay) */}
            {mobileOpen && (
              <div className="fixed inset-0 z-40 md:hidden">
                <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
                <div className="absolute left-0 top-0 bottom-0 w-72 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-md bg-gradient-to-br from-indigo-600 to-violet-500 flex items-center justify-center text-white font-semibold">MC</div>
                      <div>
                        <h3 className="text-sm font-semibold">Mission Control</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Operations</p>
                      </div>
                    </div>
                    <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700">
                      <LogOut className="h-5 w-5" />
                    </button>
                  </div>

                  <nav className="mt-6">
                    <ul className="space-y-2">
                      {NAV.map((item) => (
                        <li key={item.href}>
                          <Link href={item.href} className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700">
                            <item.icon className="h-5 w-5" />
                            <span>{item.label}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              </div>
            )}
          </div>
        </AppProviders>
      </body>
    </html>
  );
}