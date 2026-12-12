"use client";

import { Clock, Leaf, Pizza, Smile, Star } from "lucide-react";
import { SlideUp } from "@/components/shared/MotionPrimitives";

const STRENGTHS = [
  {
    icon: Pizza,
    title: "All Kinds of Pizzas",
    description:
      "From classic Neapolitan Margherita to smoky Meat Lovers and gourmet truffle pies.",
  },
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    description:
      "San Marzano tomatoes, fior di latte mozzarella, and garden herbs prepped daily.",
  },
  {
    icon: Smile,
    title: "Best Artisan Taste",
    description:
      "Verified local vendors using cold-fermented dough and high-heat stone ovens.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description:
      "Choose your exact delivery date and track every order from Pending to Accepted.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Browse & Filter Menu",
    desc: "Search approved pizzas by name, category, location, or price across trusted kitchens.",
  },
  {
    step: "02",
    title: "Schedule Your Order",
    desc: "Pick your delivery date, enter your address, and add any special crust or spice notes.",
  },
  {
    step: "03",
    title: "Kitchen Accepts & Delivers",
    desc: "Vendors confirm your order in real time and bake it fresh for your scheduled delivery.",
  },
];

const TESTIMONIALS = [
  {
    name: "Arif Rahman",
    role: "Dhaka Foodie",
    quote:
      "Ordered a Diavola Hot Honey for Friday dinner—the crust arrived crisp and bubbling right on schedule.",
  },
  {
    name: "Nusrat Jahan",
    role: "Regular Customer",
    quote:
      "Love being able to filter by location and schedule orders ahead for family gatherings.",
  },
  {
    name: "Marco Rossi",
    role: "Partner Vendor",
    quote:
      "PizzaHub's vendor dashboard makes managing daily specials and customer orders effortless.",
  },
];

export function WhyChooseSection() {
  return (
    <section
      id="why-choose"
      className="bg-[#fcf9f4] py-16 dark:bg-[#14110f]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SlideUp>
          <span className="ph-eyebrow">Our Strength</span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-stone-900 dark:text-white sm:text-4xl">
            Why Choose PizzaHub?
          </h2>
        </SlideUp>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STRENGTHS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <SlideUp key={item.title} delay={idx * 0.06}>
                <div className="rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-[#1d1815]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-[#d93829] dark:bg-red-950/40">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-stone-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                    {item.description}
                  </p>
                </div>
              </SlideUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-t border-amber-200/50 bg-white py-16 dark:border-stone-800 dark:bg-[#181412]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SlideUp>
          <span className="ph-eyebrow">Simple Ordering</span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-stone-900 dark:text-white sm:text-4xl">
            How PizzaHub Works
          </h2>
        </SlideUp>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map((item, idx) => (
            <SlideUp key={item.step} delay={idx * 0.08}>
              <div className="relative rounded-2xl border border-stone-200 bg-[#fcf9f4] p-7 dark:border-stone-800 dark:bg-[#1f1a17]">
                <span className="inline-block rounded-full bg-[#d93829] px-3.5 py-1 text-xs font-extrabold text-white">
                  Step {item.step}
                </span>
                <h3 className="mt-4 text-xl font-bold text-stone-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                  {item.desc}
                </p>
              </div>
            </SlideUp>
          ))}
        </div>

        {/* Client Testimonials inspired by reference */}
        <div className="mt-16">
          <SlideUp>
            <span className="ph-eyebrow">Customer Feedback</span>
            <h3 className="mt-2 text-2xl font-extrabold text-stone-900 dark:text-white sm:text-3xl">
              Loved by Pizza Enthusiasts
            </h3>
          </SlideUp>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, idx) => (
              <SlideUp key={t.name} delay={idx * 0.06}>
                <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-[#1d1815]">
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-4 border-t border-stone-100 pt-3 dark:border-stone-800">
                    <p className="text-sm font-bold text-stone-900 dark:text-white">
                      {t.name}
                    </p>
                    <p className="text-xs text-stone-500 dark:text-stone-400">
                      {t.role}
                    </p>
                  </div>
                </div>
              </SlideUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
