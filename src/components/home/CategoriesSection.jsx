"use client";

import Link from "next/link";
import { ArrowUpRight, Flame } from "lucide-react";
import { CATEGORY_CARDS } from "@/lib/constants";
import { SlideUp, HoverCard } from "@/components/shared/MotionPrimitives";

export default function CategoriesSection() {
  return (
    <section
      id="categories"
      className="border-y border-amber-200/50 bg-white py-16 dark:border-stone-800 dark:bg-[#181412]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SlideUp>
          <span className="ph-eyebrow">Straight From The Hearth</span>
          <div className="mt-2 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className="text-3xl font-extrabold tracking-tight text-stone-900 dark:text-white sm:text-4xl">
              Explore Pizza Categories
            </h2>
            <p className="max-w-md text-sm text-stone-600 dark:text-stone-400">
              Filter by style, crust, or craving—every item is crafted fresh and
              verified by PizzaHub.
            </p>
          </div>
        </SlideUp>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORY_CARDS.map((cat, index) => (
            <SlideUp key={cat.name} delay={index * 0.04}>
              <HoverCard className="h-full">
                <Link
                  href={`/menu?category=${cat.slug}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-stone-200 bg-[#fcf9f4] p-6 transition hover:border-[#d93829] hover:shadow-md dark:border-stone-800 dark:bg-[#1f1a17]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold ${cat.accent}`}
                      >
                        <Flame className="h-3 w-3" />
                        {cat.badge}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-stone-700 shadow-sm transition group-hover:bg-[#d93829] group-hover:text-white dark:bg-stone-800 dark:text-stone-200">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-stone-900 dark:text-white">
                      {cat.name}
                    </h3>
                    <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
                      {cat.subtitle}
                    </p>
                  </div>
                  <p className="mt-5 text-xs font-bold uppercase tracking-wider text-[#d93829]">
                    View Dishes →
                  </p>
                </Link>
              </HoverCard>
            </SlideUp>
          ))}
        </div>
      </div>
    </section>
  );
}
