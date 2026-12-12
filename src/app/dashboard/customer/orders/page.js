"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { Calendar, Eye, MapPin, ShoppingBag, X, XCircle } from "lucide-react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import DashboardShell from "@/components/dashboard/DashboardShell";
import { apiFetch } from "@/lib/api";
import { STATUS_STYLES } from "@/lib/constants";

function CustomerOrdersView({ user }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [cancellingId, setCancellingId] = useState("");

  useEffect(() => {
    let active = true;
    async function initOrders() {
      try {
        const res = await apiFetch("/api/orders/my-orders", { auth: true });
        if (active) setOrders(res.orders || []);
      } catch (err) {
        if (active) toast.error(err.message || "Failed to load your orders.");
      } finally {
        if (active) setLoading(false);
      }
    }
    initOrders();
    return () => {
      active = false;
    };
  }, []);

  const handleCancelOrder = async (orderId) => {
    try {
      setCancellingId(orderId);
      const res = await apiFetch(`/api/orders/${orderId}/cancel`, {
        method: "PATCH",
        auth: true,
      });
      toast.success(res.message || "Order cancelled.");
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: "cancelled" } : o))
      );
      if (selectedOrder?.id === orderId) {
        setSelectedOrder((prev) => (prev ? { ...prev, status: "cancelled" } : null));
      }
    } catch (err) {
      toast.error(err.message || "Unable to cancel order.");
    } finally {
      setCancellingId("");
    }
  };

  return (
    <DashboardShell
      user={user}
      title="My Orders"
      subtitle="Track delivery dates, status updates, and cancel pending requests"
    >
      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className="h-28 animate-pulse rounded-2xl bg-stone-200 dark:bg-stone-800" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center dark:border-stone-700 dark:bg-[#1d1815]">
          <ShoppingBag className="mx-auto h-10 w-10 text-[#d93829]" />
          <h2 className="mt-3 text-lg font-bold text-stone-900 dark:text-white">
            No Orders Yet
          </h2>
          <p className="mt-1 text-sm text-stone-500">
            Browse our fresh wood-fired menu and place your first order.
          </p>
          <Link
            href="/menu"
            className="mt-5 inline-block rounded-full bg-[#d93829] px-6 py-2.5 text-sm font-bold text-white"
          >
            Browse Pizzas
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center dark:border-stone-800 dark:bg-[#1d1815]"
            >
              <div className="flex items-center gap-4">
                <img
                  src={order.item?.images?.[0] || "/hero.jpeg"}
                  alt={order.item?.itemName || "Pizza"}
                  className="h-20 w-20 shrink-0 rounded-xl object-cover"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-stone-900 dark:text-white">
                      {order.item?.itemName || "Menu Item"}
                    </h3>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-bold capitalize ${
                        STATUS_STYLES[order.status] || STATUS_STYLES.pending
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-stone-500">
                    Vendor:{" "}
                    {order.vendor?.businessName || order.vendor?.name || "Partner Kitchen"}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs text-stone-600 dark:text-stone-400">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[#d93829]" />
                      Delivery: {order.deliveryDate}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-amber-500" />
                      {order.deliveryAddress}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-stone-400">
                    Requested on {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedOrder(order)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 px-3.5 py-2 text-xs font-bold text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Details
                </button>
                {order.status === "pending" && (
                  <button
                    type="button"
                    disabled={cancellingId === order.id}
                    onClick={() => handleCancelOrder(order.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-red-50 px-3.5 py-2 text-xs font-bold text-[#d93829] hover:bg-red-100 disabled:opacity-50 dark:bg-red-950/40"
                  >
                    <XCircle className="h-3.5 w-3.5" />
                    {cancellingId === order.id ? "Cancelling..." : "Cancel Order"}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Order Details & Status Timeline Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl border border-stone-200 bg-white p-6 shadow-xl dark:border-stone-800 dark:bg-[#1d1815]">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-stone-900 dark:text-white">
                Order Details
              </h2>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="rounded-full p-1.5 text-stone-500 hover:bg-stone-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-center gap-3 rounded-xl bg-[#fcf9f4] p-3 dark:bg-stone-900">
                <img
                  src={selectedOrder.item?.images?.[0] || "/hero.jpeg"}
                  alt={selectedOrder.item?.itemName || "Item"}
                  className="h-14 w-14 rounded-lg object-cover"
                />
                <div>
                  <p className="font-bold text-stone-900 dark:text-white">
                    {selectedOrder.item?.itemName || "Menu Item"}
                  </p>
                  <p className="text-xs text-stone-500">
                    ${Number(selectedOrder.item?.price || 0).toFixed(2)} •{" "}
                    {selectedOrder.vendor?.businessName || selectedOrder.vendor?.name}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-xl border border-stone-200 p-3 dark:border-stone-800">
                <div>
                  <p className="text-xs text-stone-500">Delivery Date</p>
                  <p className="font-semibold text-stone-900 dark:text-white">
                    {selectedOrder.deliveryDate}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-stone-500">Status</p>
                  <span
                    className={`mt-0.5 inline-block rounded-full border px-2.5 py-0.5 text-xs font-bold capitalize ${
                      STATUS_STYLES[selectedOrder.status]
                    }`}
                  >
                    {selectedOrder.status}
                  </span>
                </div>
                <div className="col-span-2">
                  <p className="text-xs text-stone-500">Delivery Address</p>
                  <p className="font-semibold text-stone-900 dark:text-white">
                    {selectedOrder.deliveryAddress}
                  </p>
                </div>
                {selectedOrder.message && (
                  <div className="col-span-2">
                    <p className="text-xs text-stone-500">Special Instructions</p>
                    <p className="text-stone-700 dark:text-stone-300">
                      {selectedOrder.message}
                    </p>
                  </div>
                )}
              </div>

              {/* Order Status Timeline (Optional Feature) */}
              <div className="rounded-xl border border-stone-200 p-4 dark:border-stone-800">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-stone-500">
                  Order Status Timeline
                </p>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <div className="flex flex-col items-center gap-1 text-emerald-600">
                    <span className="h-3 w-3 rounded-full bg-emerald-500" />
                    <span>Submitted</span>
                  </div>
                  <div className="h-0.5 flex-1 bg-stone-200 mx-2" />
                  <div
                    className={`flex flex-col items-center gap-1 ${
                      selectedOrder.status === "pending"
                        ? "text-amber-600"
                        : "text-emerald-600"
                    }`}
                  >
                    <span
                      className={`h-3 w-3 rounded-full ${
                        selectedOrder.status === "pending"
                          ? "bg-amber-400"
                          : "bg-emerald-500"
                      }`}
                    />
                    <span>Vendor Review</span>
                  </div>
                  <div className="h-0.5 flex-1 bg-stone-200 mx-2" />
                  <div
                    className={`flex flex-col items-center gap-1 ${
                      selectedOrder.status === "accepted"
                        ? "text-emerald-600"
                        : selectedOrder.status === "rejected" ||
                            selectedOrder.status === "cancelled"
                          ? "text-red-600"
                          : "text-stone-400"
                    }`}
                  >
                    <span
                      className={`h-3 w-3 rounded-full ${
                        selectedOrder.status === "accepted"
                          ? "bg-emerald-500"
                          : selectedOrder.status === "rejected" ||
                              selectedOrder.status === "cancelled"
                            ? "bg-red-500"
                            : "bg-stone-300"
                      }`}
                    />
                    <span className="capitalize">
                      {selectedOrder.status === "pending"
                        ? "Confirmed"
                        : selectedOrder.status}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}

export default function CustomerOrdersPage() {
  return (
    <ProtectedRoute allowedRoles={["customer"]}>
      {(user) => <CustomerOrdersView user={user} />}
    </ProtectedRoute>
  );
}
