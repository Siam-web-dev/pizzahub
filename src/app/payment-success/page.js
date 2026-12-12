"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, Sparkles } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import { apiFetch } from "@/lib/api";

function PaymentSuccessContent({ user }) {
  const [plan, setPlan] = useState(user.subscriptionPlan || "free");
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let active = true;
    async function checkStatus() {
      try {
        const res = await apiFetch("/api/subscription/status", { auth: true });
        if (active && res.subscription?.plan) {
          setPlan(res.subscription.plan);
        }
      } finally {
        if (active) setChecking(false);
      }
    }
    checkStatus();
    return () => {
      active = false;
    };
  }, []);

  const isPremium = plan === "premium";

  return (
    <div className="mx-auto max-w-lg rounded-3xl border border-stone-200 bg-white p-8 text-center shadow-sm dark:border-stone-800 dark:bg-[#1d1815]">
      {checking ? (
        <div className="space-y-3 py-6">
          <Clock className="mx-auto h-10 w-10 animate-spin text-amber-500" />
          <p className="text-sm font-semibold text-stone-600">
            Checking your verified subscription status...
          </p>
        </div>
      ) : isPremium ? (
        <>
          <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-500" />
          <h1 className="mt-4 text-2xl font-extrabold text-stone-900 dark:text-white">
            Welcome to PizzaHub Premium!
          </h1>
          <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
            Your payment has been verified via Stripe webhook. You now have
            unlimited active menu items and featured homepage placement.
          </p>
        </>
      ) : (
        <>
          <Sparkles className="mx-auto h-14 w-14 text-amber-500" />
          <h1 className="mt-4 text-2xl font-extrabold text-stone-900 dark:text-white">
            Payment Received — Processing Confirmation
          </h1>
          <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
            For security, your Premium plan activates automatically once Stripe
            delivers the verified webhook confirmation to our server.
          </p>
        </>
      )}

      <div className="mt-8 flex justify-center gap-3">
        <Link
          href="/dashboard/vendor/subscription"
          className="rounded-full bg-[#d93829] px-6 py-2.5 text-sm font-bold text-white"
        >
          Back to Subscription
        </Link>
        <Link
          href="/dashboard/vendor"
          className="rounded-full border border-stone-300 px-6 py-2.5 text-sm font-bold text-stone-700 dark:border-stone-700 dark:text-stone-200"
        >
          Vendor Dashboard
        </Link>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <ProtectedRoute allowedRoles={["vendor"]}>
          {(user) => <PaymentSuccessContent user={user} />}
        </ProtectedRoute>
      </main>
      <Footer />
    </div>
  );
}
