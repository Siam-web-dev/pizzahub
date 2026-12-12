import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-amber-200/60 bg-[#f6efe4] text-stone-700 dark:border-stone-800 dark:bg-[#191512] dark:text-stone-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-12 w-12 overflow-hidden rounded-full border border-amber-300 bg-white">
              <Image
                src="/logo.jpeg"
                alt="PizzaHub"
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div>
              <span className="text-xl font-extrabold text-stone-900 dark:text-white">
                Pizza<span className="text-[#d93829]">Hub</span>
              </span>
              <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                Artisan Pizza Marketplace
              </p>
            </div>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
            Connecting pizza lovers with authentic wood-fired kitchens. Hand-stretched
            dough, fresh ingredients, and reliable doorstep delivery.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-stone-900 dark:text-white">
            Information
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/" className="hover:text-[#d93829]">
                Home
              </Link>
            </li>
            <li>
              <Link href="/menu" className="hover:text-[#d93829]">
                Browse Menu
              </Link>
            </li>
            <li>
              <Link href="/#why-choose" className="hover:text-[#d93829]">
                Why Choose Us
              </Link>
            </li>
            <li>
              <Link href="/#how-it-works" className="hover:text-[#d93829]">
                How It Works
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-stone-900 dark:text-white">
            Top Categories
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/menu?category=classic" className="hover:text-[#d93829]">
                Classic Pizzas
              </Link>
            </li>
            <li>
              <Link href="/menu?category=vegetarian" className="hover:text-[#d93829]">
                Vegetarian Pizzas
              </Link>
            </li>
            <li>
              <Link href="/menu?category=meat" className="hover:text-[#d93829]">
                Meat Lovers
              </Link>
            </li>
            <li>
              <Link href="/menu?category=specialty" className="hover:text-[#d93829]">
                Specialty & Gourmet
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-stone-900 dark:text-white">
            Contact & Partner
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-stone-600 dark:text-stone-400">
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#d93829]" />
              Banani & Dhanmondi Kitchens, Dhaka
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-[#d93829]" />
              +880 1700-000000
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-[#d93829]" />
              hello@pizzahub.app
            </li>
          </ul>
          <Link
            href="/auth/sign-up"
            className="mt-5 inline-block rounded-full bg-amber-400 px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-stone-950 shadow-sm transition hover:bg-amber-300"
          >
            Join as Customer or Vendor
          </Link>
        </div>
      </div>

      <div className="border-t border-amber-200/60 bg-white/70 py-5 text-center text-sm text-stone-600 dark:border-stone-800 dark:bg-[#14110f] dark:text-stone-400">
        <p>
          © {new Date().getFullYear()}{" "}
          <span className="font-bold text-[#d93829]">PizzaHub</span>. All Rights
          Reserved.
        </p>
      </div>
    </footer>
  );
}
