"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Calendar, Check, MapPin, MessageSquare, User, X } from "lucide-react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import DashboardShell from "@/components/dashboard/DashboardShell";
import { apiFetch } from "@/lib/api";
import { STATUS_STYLES } from "@/lib/constants";

function VendorOrdersView({ user }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState("");

  useEffect(() => {
    let active = true;
    async function initOrders() {
      try {
        const res = await apiFetch("/api/orders/vendor-orders", { auth: true });
        if (active) setOrders(res.orders || []);
      } catch (err) {
        if (active) toast.error(err.message || "Failed to load customer orders.");
      } finally {
        if (active) setLoading(false);
      }
    }
    initOrders();
    return () => {
      active = false;
    };
  }, []);

  const handleDecision = async (orderId, nextStatus) => {
    try {
      setProcessingId(orderId);
      const res = await apiFetch(`/api/orders/${orderId}/status`, {
        method: "PATCH",
        auth: true,
        body: { status: nextStatus },
      });
      toast.success(res.message || `Order ${nextStatus}.`);
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? res.order : o))
      );
    } catch (err) {
      toast.error(err.message || "Could not update order.");
    } finally {
      setProcessingId("");
    }
  };

  return (
    <DashboardShell
      user={user}
      title="Customer Orders"
      subtitle="Review and accept or reject pending pizza orders"
    >
      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className="h-28 animate-pulse rounded-2xl bg-stone-200 dark:bg-stone-800" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center dark:border-stone-700 dark:bg-[#1d1815]">
          <p className="text-base font-bold text-stone-800 dark:text-white">
            No customer orders yet.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center dark:border-stone-800 dark:bg-[#1d1815]"
            >
              <div className="space-y-2">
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

                <div className="flex flex-wrap gap-4 text-xs text-stone-600 dark:text-stone-400">
                  <span className="inline-flex items-center gap-1">
                    <User className="h-3.5 w-3.5 text-[#d93829]" />
                    {order.customer?.name || "Customer"} (
                    {order.customer?.email || "N/A"})
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-amber-500" />
                    Delivery: {order.deliveryDate}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#d93829]" />
                    {order.deliveryAddress}
                  </span>
                </div>

                {order.message && (
                  <p className="inline-flex items-start gap-1.5 rounded-lg bg-[#fcf9f4] px-3 py-1.5 text-xs text-stone-600 dark:bg-stone-900 dark:text-stone-300">
                    <MessageSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                    {order.message}
                  </p>
                )}
              </div>

              {order.status === "pending" && (
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    disabled={processingId === order.id}
                    onClick={() => handleDecision(order.id, "accepted")}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-50"
                  >
                    <Check className="h-4 w-4" />
                    Accept
                  </button>
                  <button
                    type="button"
                    disabled={processingId === order.id}
                    onClick={() => handleDecision(order.id, "rejected")}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-red-50 px-4 py-2 text-xs font-bold text-[#d93829] hover:bg-red-100 disabled:opacity-50 dark:bg-red-950/40"
                  >
                    <X className="h-4 w-4" />
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </DashboardShell>
  );
}

export default function VendorOrdersPage() {
  return (
    <ProtectedRoute allowedRoles={["vendor"]}>
      {(user) => <VendorOrdersView user={user} />}
    </ProtectedRoute>
  );
}
