"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Pizza } from "lucide-react";
import { apiFetch } from "@/lib/api";
import MenuCard from "@/components/shared/MenuCard";
import { SlideUp } from "@/components/shared/MotionPrimitives";

export default function FeaturedMenu() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadFeatured() {
      try {
        setLoading(true);
        const res = await apiFetch("/api/menu?featured=true&limit=6");
        if (active) {
          setItems(res.items || []);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Could not load featured pizzas.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadFeatured();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SlideUp>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="ph-eyebrow">Popular Dishes</span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-stone-900 dark:text-white sm:text-4xl">
              Featured Menu Items
            </h2>
          </div>
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 self-start rounded-full bg-amber-400 px-5 py-2.5 text-sm font-bold text-stone-950 shadow-sm transition hover:bg-amber-300 sm:self-auto"
          >
            Browse Full Menu
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </SlideUp>

      {loading ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="overflow-hidden rounded-2xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-[#1d1815]"
            >
              <div className="h-48 w-full animate-pulse rounded-xl bg-stone-200 dark:bg-stone-800" />
              <div className="mt-4 h-5 w-2/3 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
              <div className="mt-2 h-4 w-full animate-pulse rounded bg-stone-100 dark:bg-stone-800/70" />
              <div className="mt-5 h-10 w-full animate-pulse rounded-xl bg-stone-200 dark:bg-stone-800" />
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="mt-10 rounded-2xl border border-red-200 bg-red-50 p-8 text-center text-red-700 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-300">
          <p className="font-semibold">{error}</p>
        </div>
      ) : items.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center dark:border-stone-700 dark:bg-[#1d1815]">
          <Pizza className="mx-auto h-10 w-10 text-[#d93829]" />
          <h3 className="mt-3 text-lg font-bold text-stone-900 dark:text-white">
            Fresh Menu Items Coming Soon
          </h3>
          <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
            Approved vendor dishes will appear here automatically. Sign up as a
            vendor to submit your first signature pizza!
          </p>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}
