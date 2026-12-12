import Link from "next/link";
import { Pizza } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-20">
        <div className="max-w-md text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-[#d93829]">
            <Pizza className="h-8 w-8" />
          </div>
          <p className="mt-4 text-sm font-bold uppercase tracking-widest text-[#d93829]">
            404 Error
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-stone-900 dark:text-white">
            Slice Not Found
          </h1>
          <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
            The page you are looking for does not exist or has been moved.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/"
              className="rounded-full bg-[#d93829] px-6 py-2.5 text-sm font-bold text-white"
            >
              Go Home
            </Link>
            <Link
              href="/menu"
              className="rounded-full border border-stone-300 px-6 py-2.5 text-sm font-bold text-stone-800 dark:border-stone-700 dark:text-stone-200"
            >
              Browse Menu
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
