"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  ShieldCheck,
  Coins,
  ArrowLeftRight,
  CreditCard,
  Bot,
  LogOut,
  ChevronRight,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/admin/dashboard", label: "Dashboard",      icon: LayoutDashboard },
  { href: "/admin/users",     label: "Users",          icon: Users },
  { href: "/admin/kyc",       label: "KYC Review",     icon: ShieldCheck },
  { href: "/admin/assets",    label: "Assets",         icon: Coins },
  { href: "/admin/pairs",     label: "Trading Pairs",  icon: ArrowLeftRight },
  { href: "/admin/banks",     label: "Bank Management",icon: CreditCard },
  { href: "/admin/bot",       label: "Bot Monitor",    icon: Bot },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router   = useRouter();
  const pathname = usePathname();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const authed = localStorage.getItem("palmx-admin-auth") === "true";
    if (!authed && pathname !== "/admin/login") {
      router.replace("/admin/login");
    } else {
      setLoaded(true);
    }
  }, [pathname, router]);

  // Login page: no sidebar
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  if (!loaded) return null;

  function signOut() {
    localStorage.removeItem("palmx-admin-auth");
    router.replace("/admin/login");
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex">
      {/* Sidebar */}
      <aside className="w-60 flex-shrink-0 bg-black border-r border-white/8 flex flex-col">
        {/* Logo */}
        <div className="px-5 py-5 border-b border-white/8">
          <Link href="/admin/dashboard" className="flex items-center gap-2">
            <span className="text-[#e2b700] text-lg" aria-hidden="true">🌴</span>
            <span className="font-bold text-white">
              Palm<span className="text-[#e2b700]">X</span>
              <span className="text-white/40 text-xs font-normal ml-1.5">Admin</span>
            </span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#e2b700]/10 text-[#e2b700]"
                    : "text-white/50 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                {label}
                {active && <ChevronRight className="w-3.5 h-3.5 ml-auto" />}
              </Link>
            );
          })}
        </nav>

        {/* User-facing link */}
        <div className="px-3 pb-2 border-t border-white/8 pt-3">
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs text-white/30 hover:text-white/60 hover:bg-white/5 transition-colors"
          >
            ← Back to PalmX
          </Link>
        </div>

        {/* Sign out */}
        <div className="px-3 pb-4">
          <button
            onClick={signOut}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-white/40 hover:text-[#f6465d] hover:bg-[#f6465d]/8 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 overflow-auto min-h-screen">
        {children}
      </main>
    </div>
  );
}
