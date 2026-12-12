"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Check, CreditCard, Sparkles } from "lucide-react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import DashboardShell from "@/components/dashboard/DashboardShell";
import { apiFetch } from "@/lib/api";

function VendorSubscriptionView({ user }) {
  const [sub, setSub] = useState({
    plan: user.subscriptionPlan || "free",
    expiresAt: user.subscriptionExpiresAt || null,
  });
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [upgrading, setUpgrading] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadStatus() {
      try {
        const res = await apiFetch("/api/subscription/status", { auth: true });
        if (!active) return;
        setSub(res.subscription || { plan: "free", expiresAt: null });
        setTransactions(res.transactions || []);
      } catch (err) {
        if (active) toast.error(err.message || "Could not load subscription.");
      } finally {
        if (active) setLoading(false);
      }
    }
    loadStatus();
    return () => {
      active = false;
    };
  }, []);

  const handleUpgrade = async () => {
    try {
      setUpgrading(true);
      const res = await apiFetch("/api/subscription/create-checkout-session", {
        method: "POST",
        auth: true,
      });
      if (res.url) {
        window.location.href = res.url;
      } else {
        toast.error("Could not start Stripe Checkout.");
      }
    } catch (err) {
      toast.error(err.message || "Checkout session creation failed.");
      setUpgrading(false);
    }
  };

  const isPremium = sub.plan === "premium";

  return (
    <DashboardShell
      user={user}
      title="Vendor Subscription"
      subtitle="Upgrade to Premium for unlimited menu items and featured visibility"
    >
      <div className="grid gap-6 md:grid-cols-2">
        {/* Free Plan */}
        <div className="rounded-3xl border border-stone-200 bg-white p-7 shadow-sm dark:border-stone-800 dark:bg-[#1d1815]">
          <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-bold uppercase text-stone-700 dark:bg-stone-800 dark:text-stone-300">
            Free Plan
          </span>
          <p className="mt-4 text-3xl font-extrabold text-stone-900 dark:text-white">
            $0 <span className="text-sm font-normal text-stone-500">/ month</span>
          </p>
          <ul className="mt-6 space-y-3 text-sm text-stone-600 dark:text-stone-300">
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-emerald-500" />
              Maximum 3 active menu items
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-emerald-500" />
              Basic vendor dashboard
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-emerald-500" />
              Customer order management
            </li>
          </ul>
          <div className="mt-8">
            <span className="inline-block rounded-xl border border-stone-200 px-4 py-2 text-xs font-bold text-stone-600 dark:border-stone-700 dark:text-stone-300">
              {isPremium ? "Included" : "Current Active Plan"}
            </span>
          </div>
        </div>

        {/* Premium Plan */}
        <div className="rounded-3xl border-2 border-amber-400 bg-[#1e1b18] p-7 text-white shadow-lg">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold uppercase text-stone-950">
            <Sparkles className="h-3.5 w-3.5" />
            Premium Plan
          </span>
          <p className="mt-4 text-3xl font-extrabold">
            $19 <span className="text-sm font-normal text-stone-400">/ month</span>
          </p>
          <ul className="mt-6 space-y-3 text-sm text-stone-200">
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-amber-400" />
              Unlimited active menu items
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-amber-400" />
              Verified Premium badge on all dishes
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-amber-400" />
              Featured homepage placement priority
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-amber-400" />
              All Free plan dashboard features
            </li>
          </ul>

          <div className="mt-8">
            {isPremium ? (
              <div className="rounded-xl bg-emerald-500/20 px-4 py-2.5 text-sm font-bold text-emerald-300">
                Premium Active
                {sub.expiresAt
                  ? ` until ${new Date(sub.expiresAt).toLocaleDateString()}`
                  : ""}
              </div>
            ) : (
              <button
                type="button"
                disabled={upgrading || loading}
                onClick={handleUpgrade}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 py-3 text-sm font-extrabold text-stone-950 transition hover:bg-amber-300 disabled:opacity-60"
              >
                <CreditCard className="h-4 w-4" />
                {upgrading ? "Redirecting to Stripe..." : "Upgrade to Premium"}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Vendor billing history */}
      <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-[#1d1815]">
        <h2 className="text-lg font-bold text-stone-900 dark:text-white">
          Billing History
        </h2>
        {transactions.length === 0 ? (
          <p className="mt-3 text-sm text-stone-500">
            No subscription transactions recorded yet.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-stone-200 text-xs uppercase text-stone-500 dark:border-stone-800">
                <tr>
                  <th className="py-2 pr-4">Plan</th>
                  <th className="py-2 pr-4">Amount</th>
                  <th className="py-2 pr-4">Status</th>
                  <th className="py-2">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                {transactions.map((tx) => (
                  <tr key={tx.id}>
                    <td className="py-3 pr-4 font-semibold capitalize">
                      {tx.plan}
                    </td>
                    <td className="py-3 pr-4">
                      ${Number(tx.amount || 0).toFixed(2)} {tx.currency}
                    </td>
                    <td className="py-3 pr-4 capitalize text-emerald-600 font-semibold">
                      {tx.status}
                    </td>
                    <td className="py-3 text-stone-500">
                      {new Date(tx.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}

export default function VendorSubscriptionPage() {
  return (
    <ProtectedRoute allowedRoles={["vendor"]}>
      {(user) => <VendorSubscriptionView user={user} />}
    </ProtectedRoute>
  );
}
