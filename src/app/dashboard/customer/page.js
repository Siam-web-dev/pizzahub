"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, ShoppingBag, XCircle } from "lucide-react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import DashboardShell from "@/components/dashboard/DashboardShell";
import StatCard from "@/components/dashboard/StatCard";
import { apiFetch } from "@/lib/api";
import { STATUS_STYLES } from "@/lib/constants";

function CustomerOverview({ user }) {
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await apiFetch("/api/dashboard/customer", { auth: true });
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

  return (
    <DashboardShell
      user={user}
      title="Customer Overview"
      subtitle={`Welcome back, ${user.name || user.email}`}
    >
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-28 animate-pulse rounded-2xl bg-stone-200 dark:bg-stone-800" />
          ))}
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              label="Total Orders"
              value={stats?.totalOrders ?? 0}
              icon={ShoppingBag}
              accent="stone"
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
              label="Rejected Orders"
              value={stats?.rejectedOrders ?? 0}
              icon={XCircle}
              accent="red"
            />
          </div>

          <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-[#1d1815]">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-stone-900 dark:text-white">
                Recent Orders
              </h2>
              <Link
                href="/dashboard/customer/orders"
                className="text-sm font-bold text-[#d93829] hover:underline"
              >
                View All Orders →
              </Link>
            </div>

            {recentOrders.length === 0 ? (
              <div className="mt-6 rounded-xl border border-dashed border-stone-300 p-8 text-center dark:border-stone-700">
                <p className="text-sm text-stone-500">
                  You have not placed any pizza orders yet.
                </p>
                <Link
                  href="/menu"
                  className="mt-4 inline-block rounded-full bg-[#d93829] px-5 py-2 text-xs font-bold text-white"
                >
                  Explore Menu
                </Link>
              </div>
            ) : (
              <div className="mt-4 divide-y divide-stone-100 dark:divide-stone-800">
                {recentOrders.map((order) => (
                  <div
                    key={order.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3.5 text-sm"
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
                      className={`rounded-full border px-3 py-1 text-xs font-bold capitalize ${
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
        </>
      )}
    </DashboardShell>
  );
}

export default function CustomerDashboardPage() {
  return (
    <ProtectedRoute allowedRoles={["customer"]}>
      {(user) => <CustomerOverview user={user} />}
    </ProtectedRoute>
  );
}
