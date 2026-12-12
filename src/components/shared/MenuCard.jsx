"use client";

import Link from "next/link";
import { MapPin, Sparkles, Store } from "lucide-react";
import { HoverCard } from "./MotionPrimitives";

export default function MenuCard({ item }) {
  const mainImage = item.images?.[0] || "/hero.jpeg";
  const isPremium = item.vendor?.subscriptionPlan === "premium";

  return (
    <HoverCard className="h-full">
      <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-stone-800 dark:bg-[#1d1815]">
        <div className="relative h-52 w-full overflow-hidden bg-stone-900">
          <img
            src={mainImage}
            alt={item.itemName}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
          />
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-stone-900 shadow-sm">
              {item.category}
            </span>
            {isPremium && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-1 text-xs font-bold text-stone-950 shadow-sm">
                <Sparkles className="h-3 w-3" />
                Featured
              </span>
            )}
          </div>
          <span className="absolute bottom-3 right-3 rounded-full bg-[#1e1b18]/90 px-3.5 py-1 text-sm font-extrabold text-amber-300 shadow">
            ${Number(item.price || 0).toFixed(2)}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="line-clamp-1 text-lg font-bold text-stone-900 dark:text-stone-100">
            {item.itemName}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-sm text-stone-600 dark:text-stone-400">
            {item.description}
          </p>

          <div className="mt-4 space-y-1.5 border-t border-stone-100 pt-3 text-xs text-stone-500 dark:border-stone-800 dark:text-stone-400">
            <div className="flex items-center gap-1.5">
              <Store className="h-3.5 w-3.5 text-[#d93829]" />
              <span className="truncate font-medium text-stone-700 dark:text-stone-300">
                {item.vendor?.businessName || item.vendor?.name || "Local Kitchen"}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-amber-500" />
              <span className="truncate">{item.location}</span>
            </div>
          </div>

          <div className="mt-5">
            <Link
              href={`/menu/${item.id}`}
              className="block w-full rounded-xl bg-[#d93829] py-2.5 text-center text-sm font-semibold text-white transition hover:bg-[#b92b1e]"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    </HoverCard>
  );
}
