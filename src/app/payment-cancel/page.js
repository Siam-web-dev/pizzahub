import Link from "next/link";
import { XCircle } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

export default function PaymentCancelPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <div className="mx-auto max-w-md rounded-3xl border border-stone-200 bg-white p-8 text-center shadow-sm dark:border-stone-800 dark:bg-[#1d1815]">
          <XCircle className="mx-auto h-14 w-14 text-[#d93829]" />
          <h1 className="mt-4 text-2xl font-extrabold text-stone-900 dark:text-white">
            Checkout Cancelled
          </h1>
          <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
            No charges were made. You can upgrade to Vendor Premium whenever
            your kitchen is ready for unlimited menu items.
          </p>
          <div className="mt-7 flex justify-center gap-3">
            <Link
              href="/dashboard/vendor/subscription"
              className="rounded-full bg-[#d93829] px-6 py-2.5 text-sm font-bold text-white"
            >
              Return to Plans
            </Link>
            <Link
              href="/dashboard/vendor"
              className="rounded-full border border-stone-300 px-6 py-2.5 text-sm font-bold text-stone-700 dark:border-stone-700 dark:text-stone-200"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
