"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  ShoppingBag,
  Sparkles,
  Store,
  X,
} from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import { apiFetch } from "@/lib/api";

function MenuDetailsContent({ user }) {
  const { id } = useParams();
  const router = useRouter();

  const [item, setItem] = useState(null);
  const [activeImage, setActiveImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showOrderModal, setShowOrderModal] = useState(false);
  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState(user.address || "");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const todayStr = new Date().toISOString().split("T")[0];

  useEffect(() => {
    let active = true;

    async function loadDetails() {
      try {
        setLoading(true);
        const res = await apiFetch(`/api/menu/${id}`, { auth: true });
        if (!active) return;
        setItem(res.item);
        setActiveImage(res.item?.images?.[0] || "/hero.jpeg");
        setError("");
      } catch (err) {
        if (!active) return;
        setError(err.message || "Could not load this menu item.");
      } finally {
        if (active) setLoading(false);
      }
    }

    if (id) loadDetails();
    return () => {
      active = false;
    };
  }, [id]);

  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    if (!deliveryDate) {
      toast.error("Please choose a delivery date.");
      return;
    }
    if (deliveryAddress.trim().length < 5) {
      toast.error("Please enter a valid delivery address.");
      return;
    }

    try {
      setSubmitting(true);
      const res = await apiFetch("/api/orders", {
        method: "POST",
        auth: true,
        body: {
          itemId: item.id,
          deliveryDate,
          deliveryAddress: deliveryAddress.trim(),
          message: message.trim(),
        },
      });

      toast.success(res.message || "Order placed successfully!");
      setShowOrderModal(false);
      setMessage("");
      if (user.role === "customer") {
        router.push("/dashboard/customer/orders");
      }
    } catch (err) {
      toast.error(err.message || "Failed to place order.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="h-96 animate-pulse rounded-3xl bg-stone-200 dark:bg-stone-800" />
          <div className="space-y-4">
            <div className="h-8 w-2/3 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
            <div className="h-5 w-1/3 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
            <div className="h-28 w-full animate-pulse rounded bg-stone-100 dark:bg-stone-800" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <div className="rounded-3xl border border-red-200 bg-white p-10 shadow-sm dark:border-red-900/40 dark:bg-[#1d1815]">
          <h1 className="text-2xl font-extrabold text-stone-900 dark:text-white">
            Menu Item Unavailable
          </h1>
          <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
            {error || "This pizza could not be found."}
          </p>
          <Link
            href="/menu"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#d93829] px-6 py-2.5 text-sm font-bold text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Menu
          </Link>
        </div>
      </div>
    );
  }

  const isOwnItem = item.vendorId === user.id;
  const isAdmin = user.role === "admin";
  const isApproved = item.status === "approved";
  const canOrder = isApproved && !isOwnItem && !isAdmin;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/menu"
        className="inline-flex items-center gap-2 text-sm font-semibold text-stone-600 hover:text-[#d93829] dark:text-stone-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Browse Menu
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        {/* Image Gallery */}
        <div>
          <div className="relative h-80 overflow-hidden rounded-3xl border border-stone-200 bg-stone-900 shadow-sm sm:h-[420px] dark:border-stone-800">
            <img
              src={activeImage}
              alt={item.itemName}
              className="h-full w-full object-cover"
            />
          </div>
          {item.images?.length > 1 && (
            <div className="mt-4 flex flex-wrap gap-3">
              {item.images.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(imgUrl)}
                  className={`h-20 w-20 overflow-hidden rounded-xl border-2 transition ${
                    activeImage === imgUrl
                      ? "border-[#d93829]"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${item.itemName} ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Item Details */}
        <div className="flex flex-col justify-between rounded-3xl border border-stone-200 bg-white p-7 shadow-sm dark:border-stone-800 dark:bg-[#1d1815]">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-red-50 px-3.5 py-1 text-xs font-bold text-[#d93829] dark:bg-red-950/40">
                {item.category}
              </span>
              {item.vendor?.subscriptionPlan === "premium" && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-stone-950">
                  <Sparkles className="h-3 w-3" />
                  Premium Kitchen
                </span>
              )}
              {!isApproved && (
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase text-amber-800">
                  {item.status}
                </span>
              )}
            </div>

            <h1 className="mt-4 text-3xl font-extrabold text-stone-900 dark:text-white">
              {item.itemName}
            </h1>
            <p className="mt-2 text-3xl font-extrabold text-[#d93829]">
              ${Number(item.price || 0).toFixed(2)}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
              {item.description}
            </p>

            <div className="mt-6 space-y-3 rounded-2xl border border-stone-200 bg-[#fcf9f4] p-4 text-sm dark:border-stone-800 dark:bg-[#161311]">
              <div className="flex items-center gap-2.5">
                <Store className="h-4 w-4 text-[#d93829]" />
                <span className="font-semibold text-stone-800 dark:text-stone-200">
                  Kitchen:{" "}
                  {item.vendor?.businessName || item.vendor?.name || "Partner Kitchen"}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-amber-500" />
                <span className="text-stone-600 dark:text-stone-400">
                  Location: {item.location}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8">
            {canOrder ? (
              <button
                type="button"
                onClick={() => setShowOrderModal(true)}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#d93829] py-3.5 text-base font-bold text-white shadow-md transition hover:bg-[#b92b1e]"
              >
                <ShoppingBag className="h-5 w-5" />
                Order Now
              </button>
            ) : (
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-center text-sm font-semibold text-amber-900 dark:border-amber-900/40 dark:bg-amber-950/30 dark:text-amber-200">
                {isOwnItem
                  ? "You cannot order your own menu item."
                  : isAdmin
                    ? "Admin accounts cannot place customer orders."
                    : "This item is currently not available for ordering."}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Order Form Modal */}
      {showOrderModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-6 shadow-xl dark:border-stone-800 dark:bg-[#1d1815]">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-stone-900 dark:text-white">
                Complete Your Order
              </h2>
              <button
                type="button"
                onClick={() => setShowOrderModal(false)}
                className="rounded-full p-1.5 text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-3 rounded-xl bg-[#fcf9f4] p-3 text-sm dark:bg-stone-900">
              <p className="font-bold text-stone-900 dark:text-white">
                {item.itemName}
              </p>
              <p className="text-xs text-stone-500">
                ${Number(item.price).toFixed(2)} •{" "}
                {item.vendor?.businessName || item.vendor?.name}
              </p>
            </div>

            <form onSubmit={handleOrderSubmit} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-stone-300">
                  Delivery Date
                </label>
                <div className="relative">
                  <Calendar className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-stone-400" />
                  <input
                    type="date"
                    min={todayStr}
                    required
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full rounded-xl border border-stone-300 bg-stone-50 py-2.5 pl-10 pr-4 text-sm text-stone-900 outline-none focus:border-[#d93829] dark:border-stone-700 dark:bg-stone-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-stone-300">
                  Delivery Address
                </label>
                <input
                  type="text"
                  required
                  placeholder="House 14, Road 7, Banani, Dhaka"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-[#d93829] dark:border-stone-700 dark:bg-stone-900 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-stone-300">
                  Special Instructions{" "}
                  <span className="font-normal text-stone-400">(Optional)</span>
                </label>
                <textarea
                  rows={3}
                  placeholder="Extra chili flakes, ring the doorbell..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-[#d93829] dark:border-stone-700 dark:bg-stone-900 dark:text-white"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-[#d93829] py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#b92b1e] disabled:opacity-60"
              >
                {submitting ? "Placing Order..." : "Confirm Order"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function MenuDetailsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <ProtectedRoute>
          {(user) => <MenuDetailsContent user={user} />}
        </ProtectedRoute>
      </main>
      <Footer />
    </div>
  );
}
