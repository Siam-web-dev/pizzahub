"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Receipt } from "lucide-react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import DashboardShell from "@/components/dashboard/DashboardShell";
import { apiFetch } from "@/lib/api";
import { STATUS_STYLES } from "@/lib/constants";

function AdminTransactionsView({ user }) {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await apiFetch("/api/transactions", { auth: true });
        if (active) setTransactions(res.transactions || []);
      } catch (err) {
        if (active) toast.error(err.message || "Failed to load transactions.");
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
      title="Platform Transactions"
      subtitle="Read-only Stripe subscription payment records"
    >
      {loading ? (
        <div className="h-48 animate-pulse rounded-2xl bg-stone-200 dark:bg-stone-800" />
      ) : transactions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center dark:border-stone-700 dark:bg-[#1d1815]">
          <Receipt className="mx-auto h-10 w-10 text-[#d93829]" />
          <p className="mt-3 text-base font-bold text-stone-800 dark:text-white">
            No Transactions Recorded Yet
          </p>
          <p className="mt-1 text-sm text-stone-500">
            Verified Stripe webhook payments for Vendor Premium plans will appear here.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-[#1d1815]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-stone-200 bg-stone-50 text-xs uppercase text-stone-500 dark:border-stone-800 dark:bg-stone-900">
              <tr>
                <th className="px-5 py-3.5">Vendor</th>
                <th className="px-5 py-3.5">Plan</th>
                <th className="px-5 py-3.5">Amount</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
              {transactions.map((tx) => (
                <tr key={tx.id}>
                  <td className="px-5 py-4">
                    <p className="font-bold text-stone-900 dark:text-white">
                      {tx.vendor?.businessName || tx.vendor?.name || "Vendor"}
                    </p>
                    <p className="text-xs text-stone-500">
                      {tx.vendor?.email || tx.vendorId}
                    </p>
                  </td>
                  <td className="px-5 py-4 capitalize font-semibold">
                    {tx.plan}
                  </td>
                  <td className="px-5 py-4 font-bold">
                    ${Number(tx.amount || 0).toFixed(2)} {tx.currency || "USD"}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-bold capitalize ${
                        STATUS_STYLES[tx.status] || STATUS_STYLES.paid
                      }`}
                    >
                      {tx.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-stone-500">
                    {new Date(tx.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardShell>
  );
}

export default function AdminTransactionsPage() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      {(user) => <AdminTransactionsView user={user} />}
    </ProtectedRoute>
  );
}
