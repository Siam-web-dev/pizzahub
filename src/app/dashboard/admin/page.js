"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Clock,
  Pizza,
  Receipt,
  Store,
  UserCheck,
  Users,
} from "lucide-react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import DashboardShell from "@/components/dashboard/DashboardShell";
import StatCard from "@/components/dashboard/StatCard";
import { apiFetch } from "@/lib/api";

function SimpleBarChart({ title, data, colorClass = "bg-[#d93829]" }) {
  const max = Math.max(...data.map((d) => d.count), 1);

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-[#1d1815]">
      <h3 className="text-base font-bold text-stone-900 dark:text-white">
        {title}
      </h3>
      {data.length === 0 ? (
        <p className="mt-4 text-sm text-stone-500">No data recorded yet.</p>
      ) : (
        <div className="mt-5 space-y-3.5">
          {data.map((row) => {
            const pct = Math.round((row.count / max) * 100);
            return (
              <div key={row.name}>
                <div className="mb-1 flex justify-between text-xs font-semibold">
                  <span className="capitalize text-stone-700 dark:text-stone-300">
                    {row.name}
                  </span>
                  <span className="text-stone-500">{row.count}</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-stone-100 dark:bg-stone-800">
                  <div
                    className={`h-full rounded-full transition-all ${colorClass}`}
                    style={{ width: `${Math.max(pct, 6)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function AdminOverview({ user }) {
  const [stats, setStats] = useState(null);
  const [charts, setCharts] = useState({
    categoryBreakdown: [],
    orderStatusBreakdown: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await apiFetch("/api/dashboard/admin", { auth: true });
        if (!active) return;
        setStats(res.stats);
        setCharts(
          res.charts || { categoryBreakdown: [], orderStatusBreakdown: [] }
        );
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
      title="Admin Overview"
      subtitle="Platform analytics, approvals, and user moderation"
    >
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-28 animate-pulse rounded-2xl bg-stone-200 dark:bg-stone-800" />
          ))}
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <StatCard
              label="Total Registered Users"
              value={stats?.totalUsers ?? 0}
              icon={Users}
              accent="stone"
            />
            <StatCard
              label="Total Vendors"
              value={stats?.totalVendors ?? 0}
              icon={Store}
              accent="amber"
            />
            <StatCard
              label="Total Customers"
              value={stats?.totalCustomers ?? 0}
              icon={UserCheck}
              accent="green"
            />
            <StatCard
              label="Total Menu Items"
              value={stats?.totalMenuItems ?? 0}
              icon={Pizza}
              accent="red"
            />
            <StatCard
              label="Pending Approvals"
              value={stats?.pendingMenuItems ?? 0}
              icon={Clock}
              accent="amber"
            />
            <StatCard
              label="Total Transactions"
              value={stats?.totalTransactions ?? 0}
              icon={Receipt}
              accent="green"
            />
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <SimpleBarChart
              title="Menu Items by Category"
              data={charts.categoryBreakdown}
              colorClass="bg-[#d93829]"
            />
            <SimpleBarChart
              title="Orders by Status"
              data={charts.orderStatusBreakdown}
              colorClass="bg-amber-400"
            />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/dashboard/admin/menu"
              className="rounded-xl bg-[#d93829] px-5 py-2.5 text-sm font-bold text-white"
            >
              Review Pending Items ({stats?.pendingMenuItems ?? 0})
            </Link>
            <Link
              href="/dashboard/admin/users"
              className="rounded-xl border border-stone-300 bg-white px-5 py-2.5 text-sm font-bold text-stone-800 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
            >
              Manage Users
            </Link>
          </div>
        </>
      )}
    </DashboardShell>
  );
}

export default function AdminDashboardPage() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      {(user) => <AdminOverview user={user} />}
    </ProtectedRoute>
  );
}
