"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Pizza, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import MenuCard from "@/components/shared/MenuCard";
import { apiFetch } from "@/lib/api";
import { PIZZA_CATEGORIES } from "@/lib/constants";

function BrowseMenuContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState(initialCategory);
  const [location, setLocation] = useState(searchParams.get("location") || "all");
  const [sort, setSort] = useState(searchParams.get("sort") || "newest");

  const [items, setItems] = useState([]);
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMenu = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (category && category !== "all") params.set("category", category);
      if (location && location !== "all") params.set("location", location);
      if (sort) params.set("sort", sort);

      const res = await apiFetch(`/api/menu?${params.toString()}`);
      setItems(res.items || []);
      setLocations(res.locations || []);
    } catch (err) {
      setError(err.message || "Failed to load menu items.");
    } finally {
      setLoading(false);
    }
  }, [search, category, location, sort]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchMenu();
    }, 220);
    return () => clearTimeout(timer);
  }, [fetchMenu]);

  const handleReset = () => {
    setSearch("");
    setCategory("all");
    setLocation("all");
    setSort("newest");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <span className="ph-eyebrow">Browse Our Menu</span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-stone-900 dark:text-white sm:text-4xl">
          Freshly Baked Artisan Pizzas
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-stone-600 dark:text-stone-400">
          Search by pizza name, filter by category or kitchen location, and sort
          by price. Sign in to view full item details and place an order.
        </p>
      </div>

      {/* Filter bar */}
      <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm dark:border-stone-800 dark:bg-[#1d1815]">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-stone-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search pizza, topping, or kitchen..."
              className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2.5 pl-10 pr-4 text-sm text-stone-900 outline-none focus:border-[#d93829] focus:bg-white dark:border-stone-700 dark:bg-stone-900 dark:text-white"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-[#d93829] dark:border-stone-700 dark:bg-stone-900 dark:text-white"
            >
              <option value="all">All Categories</option>
              {PIZZA_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-[#d93829] dark:border-stone-700 dark:bg-stone-900 dark:text-white"
            >
              <option value="all">All Locations</option>
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-[#d93829] dark:border-stone-700 dark:bg-stone-900 dark:text-white"
            >
              <option value="newest">Newest First</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Category quick pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-stone-500">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Quick filter:
          </span>
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
              category === "all"
                ? "bg-[#1e1b18] text-white dark:bg-amber-400 dark:text-stone-950"
                : "bg-stone-100 text-stone-700 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-300"
            }`}
          >
            All Pies
          </button>
          {PIZZA_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                category.toLowerCase() === cat.toLowerCase()
                  ? "bg-[#d93829] text-white"
                  : "bg-stone-100 text-stone-700 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-[#1d1815]"
            >
              <div className="h-48 w-full animate-pulse rounded-xl bg-stone-200 dark:bg-stone-800" />
              <div className="mt-4 h-5 w-2/3 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
              <div className="mt-2 h-4 w-full animate-pulse rounded bg-stone-100 dark:bg-stone-800/70" />
              <div className="mt-5 h-10 w-full animate-pulse rounded-xl bg-stone-200 dark:bg-stone-800" />
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="mt-10 rounded-2xl border border-red-200 bg-red-50 p-10 text-center dark:border-red-900/40 dark:bg-red-950/30">
          <p className="font-semibold text-red-700 dark:text-red-300">{error}</p>
          <button
            type="button"
            onClick={fetchMenu}
            className="mt-4 rounded-xl bg-[#d93829] px-5 py-2 text-sm font-semibold text-white"
          >
            Try Again
          </button>
        </div>
      ) : items.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center dark:border-stone-700 dark:bg-[#1d1815]">
          <Pizza className="mx-auto h-10 w-10 text-[#d93829]" />
          <h2 className="mt-3 text-lg font-bold text-stone-900 dark:text-white">
            No Matching Pizzas Found
          </h2>
          <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
            Try clearing your search or switching to another category.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-sm font-bold text-stone-950"
          >
            <RotateCcw className="h-4 w-4" />
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function BrowseMenuPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-12">
              <div className="h-10 w-64 animate-pulse rounded bg-stone-200" />
            </div>
          }
        >
          <BrowseMenuContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
