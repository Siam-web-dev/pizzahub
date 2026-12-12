"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Flame, ShieldCheck, Truck } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-[#181311] shadow-xl">
        <div className="relative min-h-[480px] w-full sm:min-h-[540px] lg:min-h-[580px]">
          <Image
            src="/hero.jpeg"
            alt="Hot wood-fired pepperoni pizza with melted mozzarella"
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#14100e]/95 via-[#14100e]/75 to-transparent" />

          <div className="relative z-10 flex min-h-[480px] max-w-2xl flex-col justify-center px-6 py-12 sm:min-h-[540px] sm:px-12 lg:min-h-[580px] lg:px-14">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-300"
            >
              <Flame className="h-3.5 w-3.5 text-amber-400" />
              Wood-Fired Artisan Pizzerias
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Hot &amp; Fresh Pizza{" "}
              <span className="text-amber-400">Delivered</span> to Your Door
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-stone-200 sm:text-lg"
            >
              Hand-stretched heritage dough, sun-ripened tomato sauce, and
              bubbling fior di latte baked to perfection by verified local
              pizza kitchens.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-full bg-[#d93829] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#b92b1e]"
              >
                Explore Pizza Menu
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/auth/sign-up"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                Open a Vendor Kitchen
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="mt-8 flex flex-wrap items-center gap-6 text-xs font-medium text-stone-300 sm:text-sm"
            >
              <span className="inline-flex items-center gap-2">
                <Truck className="h-4 w-4 text-amber-400" />
                Scheduled Doorstep Delivery
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-amber-400" />
                Admin-Verified Kitchens
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
