"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  CreditCard,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  Pizza,
  PlusCircle,
  Receipt,
  ShoppingBag,
  Sparkles,
  User,
  Users,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { clearCachedToken } from "@/lib/api";

const ROLE_LINKS = {
  customer: [
    { label: "Overview", href: "/dashboard/customer", icon: LayoutDashboard },
    { label: "My Orders", href: "/dashboard/customer/orders", icon: ShoppingBag },
    { label: "Profile Settings", href: "/dashboard/customer/profile", icon: User },
  ],
  vendor: [
    { label: "Overview", href: "/dashboard/vendor", icon: LayoutDashboard },
    { label: "My Menu Items", href: "/dashboard/vendor/menu", icon: UtensilsCrossed },
    { label: "Add Menu Item", href: "/dashboard/vendor/add-item", icon: PlusCircle },
    { label: "Customer Orders", href: "/dashboard/vendor/orders", icon: ShoppingBag },
    { label: "Subscription", href: "/dashboard/vendor/subscription", icon: CreditCard },
    { label: "Profile Settings", href: "/dashboard/vendor/profile", icon: User },
  ],
  admin: [
    { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
    { label: "Manage Users", href: "/dashboard/admin/users", icon: Users },
    { label: "Manage Menu Items", href: "/dashboard/admin/menu", icon: Pizza },
    { label: "Transactions", href: "/dashboard/admin/transactions", icon: Receipt },
  ],
};

export default function DashboardShell({ user, title, subtitle, children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = ROLE_LINKS[user.role] || ROLE_LINKS.customer;

  const handleSignOut = async () => {
    try {
      clearCachedToken();
      await authClient.signOut();
      toast.success("Signed out.");
      router.push("/");
    } catch {
      toast.error("Failed to sign out.");
    }
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-5">
      <div>
        <Link href="/" className="flex items-center gap-3 px-2">
          <div className="relative h-10 w-10 overflow-hidden rounded-full border border-amber-200 bg-white">
            <Image src="/logo.jpeg" alt="PizzaHub" fill sizes="40px" className="object-cover" />
          </div>
          <div>
            <span className="text-lg font-extrabold text-stone-900 dark:text-white">
              Pizza<span className="text-[#d93829]">Hub</span>
            </span>
            <span className="block text-[10px] font-bold uppercase tracking-widest text-stone-500">
              {user.role} Portal
            </span>
          </div>
        </Link>

        <nav className="mt-8 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                  active
                    ? "bg-[#d93829] text-white shadow-sm"
                    : "text-stone-700 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-800"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3 border-t border-stone-200 pt-4 dark:border-stone-800">
        <div className="rounded-xl bg-[#fcf9f4] p-3 dark:bg-stone-900">
          <p className="truncate text-sm font-bold text-stone-900 dark:text-white">
            {user.name || user.email}
          </p>
          <div className="mt-1 flex items-center gap-2">
            <span className="rounded-full bg-stone-200 px-2 py-0.5 text-[11px] font-bold uppercase text-stone-700 dark:bg-stone-800 dark:text-stone-300">
              {user.role}
            </span>
            {user.role === "vendor" && (
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold uppercase ${
                  user.subscriptionPlan === "premium"
                    ? "bg-amber-400 text-stone-950"
                    : "bg-stone-200 text-stone-700 dark:bg-stone-800 dark:text-stone-300"
                }`}
              >
                {user.subscriptionPlan === "premium" && (
                  <Sparkles className="h-3 w-3" />
                )}
                {user.subscriptionPlan || "free"}
              </span>
            )}
          </div>
        </div>

        <Link
          href="/"
          className="flex items-center gap-2 rounded-xl border border-stone-200 px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800"
        >
          <Home className="h-4 w-4" />
          Back to Public Site
        </Link>

        <button
          type="button"
          onClick={handleSignOut}
          className="flex w-full items-center gap-2 rounded-xl border border-red-200 px-3.5 py-2 text-xs font-semibold text-[#d93829] hover:bg-red-50 dark:border-red-900/40 dark:hover:bg-red-950/30"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#fcf9f4] dark:bg-[#14110f]">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-stone-200 bg-white dark:border-stone-800 dark:bg-[#191512] lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile sidebar drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-72 bg-white shadow-xl dark:bg-[#191512]">
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="absolute right-3 top-4 rounded-lg p-1.5 text-stone-500"
            >
              <X className="h-5 w-5" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-stone-200 bg-white px-4 py-4 sm:px-8 dark:border-stone-800 dark:bg-[#191512]">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-stone-200 p-2 text-stone-700 lg:hidden dark:border-stone-700 dark:text-stone-200"
              aria-label="Open dashboard menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-xl font-extrabold text-stone-900 sm:text-2xl dark:text-white">
                {title}
              </h1>
              {subtitle && (
                <p className="text-xs text-stone-500 sm:text-sm dark:text-stone-400">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          <Link
            href="/menu"
            className="hidden rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-stone-950 transition hover:bg-amber-300 sm:inline-block"
          >
            Browse Menu
          </Link>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
