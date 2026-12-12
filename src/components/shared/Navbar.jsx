"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@heroui/react";
import {
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Sun,
  User,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { clearCachedToken } from "@/lib/api";
import { getDashboardHomeByRole } from "@/lib/constants";
import { useTheme } from "@/context/ThemeContext";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Browse Menu", href: "/menu" },
  { label: "Categories", href: "/#categories" },
  { label: "How It Works", href: "/#how-it-works" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const user = session?.user || null;
  const dashboardHref = getDashboardHomeByRole(user?.role);

  const handleSignOut = async () => {
    try {
      clearCachedToken();
      await authClient.signOut();
      toast.success("Signed out successfully.");
      setMobileOpen(false);
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Failed to sign out.");
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-white/95 backdrop-blur-md dark:border-stone-800 dark:bg-[#191512]/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-11 w-11 overflow-hidden rounded-full border border-amber-200 bg-[#fcf9f4] shadow-sm">
            <Image
              src="/logo.jpeg"
              alt="PizzaHub logo"
              fill
              sizes="44px"
              className="object-cover"
              priority
            />
          </div>
          <div className="leading-tight">
            <span className="block text-xl font-extrabold tracking-tight text-stone-900 dark:text-stone-100">
              Pizza<span className="text-[#d93829]">Hub</span>
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
              Wood-Fired Craft
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href.split("#")[0]) &&
                  link.href !== "/#categories" &&
                  link.href !== "/#how-it-works";
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-[#d93829] underline decoration-2 underline-offset-8"
                    : "text-stone-700 hover:text-[#d93829] dark:text-stone-200 dark:hover:text-amber-400"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 text-stone-700 transition hover:bg-stone-100 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {isPending ? (
            <div className="h-9 w-36 animate-pulse rounded-full bg-stone-200 dark:bg-stone-800" />
          ) : user ? (
            <div className="flex items-center gap-2.5">
              <Link
                href={dashboardHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#1e1b18] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#d93829] dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400"
              >
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Link>
              <Link
                href="/profile"
                title={user.name || user.email}
                className="flex items-center gap-2 rounded-full border border-stone-200 bg-stone-50 py-1 pl-1.5 pr-3 text-sm font-medium text-stone-800 transition hover:border-[#d93829] dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
              >
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.name || "User"}
                    className="h-7 w-7 rounded-full object-cover"
                  />
                ) : (
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#d93829] text-xs font-bold text-white">
                    {(user.name || user.email || "U")[0].toUpperCase()}
                  </span>
                )}
                <span className="max-w-[100px] truncate">
                  {user.name?.split(" ")[0] || "Profile"}
                </span>
              </Link>
              <Button
                variant="ghost"
                size="sm"
                onPress={handleSignOut}
                className="rounded-full border border-stone-200 px-3 text-stone-700 hover:bg-red-50 hover:text-[#d93829] dark:border-stone-700 dark:text-stone-200"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2.5">
              <Link
                href="/auth/sign-in"
                className="rounded-full px-4 py-2 text-sm font-semibold text-stone-700 transition hover:bg-stone-100 dark:text-stone-200 dark:hover:bg-stone-800"
              >
                Sign In
              </Link>
              <Link
                href="/auth/sign-up"
                className="rounded-full bg-[#d93829] px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#b92b1e]"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile buttons */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 text-stone-700 dark:border-stone-700 dark:text-stone-200"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 text-stone-800 dark:border-stone-700 dark:text-stone-100"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <div className="border-t border-stone-200 bg-white px-4 py-4 dark:border-stone-800 dark:bg-[#191512] md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-100 dark:text-stone-200 dark:hover:bg-stone-800"
              >
                {link.label}
              </Link>
            ))}

            <div className="my-1 border-t border-stone-200 dark:border-stone-800" />

            {user ? (
              <>
                <Link
                  href={dashboardHref}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-xl bg-[#1e1b18] px-4 py-2.5 text-sm font-semibold text-white dark:bg-amber-500 dark:text-stone-950"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Go to Dashboard
                </Link>
                <Link
                  href="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-xl border border-stone-200 px-4 py-2.5 text-sm font-semibold text-stone-800 dark:border-stone-700 dark:text-stone-100"
                >
                  <User className="h-4 w-4" />
                  Profile Settings
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-[#d93829]"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href="/auth/sign-in"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-stone-300 px-4 py-2.5 text-center text-sm font-semibold text-stone-800 dark:border-stone-700 dark:text-stone-100"
                >
                  Sign In
                </Link>
                <Link
                  href="/auth/sign-up"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl bg-[#d93829] px-4 py-2.5 text-center text-sm font-semibold text-white"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
