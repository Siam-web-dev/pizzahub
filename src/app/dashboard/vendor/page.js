"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  CreditCard,
  Pizza,
  PlusCircle,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import DashboardShell from "@/components/dashboard/DashboardShell";
import StatCard from "@/components/dashboard/StatCard";
import { apiFetch } from "@/lib/api";
import { STATUS_STYLES } from "@/lib/constants";

function VendorOverview({ user }) {
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await apiFetch("/api/dashboard/vendor", { auth: true });
        if (!active) return;
        setStats(res.stats);
        setRecentOrders(res.recentOrders || []);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const isPremium = (stats?.subscriptionPlan || user.subscriptionPlan) === "premium";

  return (
    <DashboardShell
      user={user}
      title="Vendor Overview"
      subtitle={user.businessName || user.name || "Your Kitchen Dashboard"}
    >
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-28 animate-pulse rounded-2xl bg-stone-200 dark:bg-stone-800" />
          ))}
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <StatCard
              label="Total Menu Items"
              value={stats?.totalMenuItems ?? 0}
              icon={Pizza}
              accent="stone"
            />
            <StatCard
              label="Active Menu Items"
              value={stats?.activeMenuItems ?? 0}
              icon={UtensilsCrossed}
              accent="green"
            />
            <StatCard
              label="Pending Orders"
              value={stats?.pendingOrders ?? 0}
              icon={Clock}
              accent="amber"
            />
            <StatCard
              label="Accepted Orders"
              value={stats?.acceptedOrders ?? 0}
              icon={CheckCircle2}
              accent="green"
            />
            <StatCard
              label="Current Plan"
              value={isPremium ? "Premium" : "Free"}
              icon={isPremium ? Sparkles : CreditCard}
              accent={isPremium ? "amber" : "red"}
            />
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm lg:col-span-2 dark:border-stone-800 dark:bg-[#1d1815]">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-stone-900 dark:text-white">
                  Recent Customer Orders
                </h2>
                <Link
                  href="/dashboard/vendor/orders"
                  className="text-sm font-bold text-[#d93829] hover:underline"
                >
                  Manage Orders →
                </Link>
              </div>

              {recentOrders.length === 0 ? (
                <p className="mt-6 text-sm text-stone-500">
                  No customer orders received yet.
                </p>
              ) : (
                <div className="mt-4 divide-y divide-stone-100 dark:divide-stone-800">
                  {recentOrders.map((order) => (
                    <div
                      key={order.id}
                      className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                    >
                      <div>
                        <p className="font-semibold text-stone-900 dark:text-white">
                          Delivery: {order.deliveryDate}
                        </p>
                        <p className="text-xs text-stone-500">
                          {order.deliveryAddress}
                        </p>
                      </div>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-bold capitalize ${
                          STATUS_STYLES[order.status] || STATUS_STYLES.pending
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-amber-200 bg-[#1e1b18] p-6 text-white shadow-sm">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-stone-950">
                  <Sparkles className="h-3 w-3" />
                  {isPremium ? "Premium Active" : "Free Tier (Max 3 Items)"}
                </span>
                <h3 className="mt-4 text-xl font-extrabold">
                  {isPremium
                    ? "Unlimited Menu & Featured Placement"
                    : "Upgrade to Vendor Premium"}
                </h3>
                <p className="mt-2 text-sm text-stone-300">
                  {isPremium
                    ? "Your kitchen enjoys unlimited active pizzas, a Premium badge, and priority homepage visibility."
                    : "Unlock unlimited active menu items, a verified Premium badge, and top homepage placement."}
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-2">
                <Link
                  href="/dashboard/vendor/add-item"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#d93829] py-2.5 text-sm font-bold text-white hover:bg-[#b92b1e]"
                >
                  <PlusCircle className="h-4 w-4" />
                  Add Menu Item
                </Link>
                {!isPremium && (
                  <Link
                    href="/dashboard/vendor/subscription"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 py-2.5 text-sm font-bold text-stone-950 hover:bg-amber-300"
                  >
                    Upgrade Plan
                  </Link>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </DashboardShell>
  );
}

export default function VendorDashboardPage() {
  return (
    <ProtectedRoute allowedRoles={["vendor"]}>
      {(user) => <VendorOverview user={user} />}
    </ProtectedRoute>
  );
}
