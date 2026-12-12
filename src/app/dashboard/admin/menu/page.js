"use client";

import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Check, EyeOff, Search, Trash2, X } from "lucide-react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import DashboardShell from "@/components/dashboard/DashboardShell";
import { apiFetch } from "@/lib/api";
import { PIZZA_CATEGORIES, STATUS_STYLES } from "@/lib/constants";

function AdminMenuManager({ user }) {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [loading, setLoading] = useState(true);

  const loadItems = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (statusFilter) params.set("status", statusFilter);
      if (categoryFilter) params.set("category", categoryFilter);
      const res = await apiFetch(`/api/menu/admin/all?${params.toString()}`, {
        auth: true,
      });
      setItems(res.items || []);
    } catch (err) {
      toast.error(err.message || "Failed to load menu items.");
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, categoryFilter]);

  useEffect(() => {
    const t = setTimeout(() => {
      loadItems();
    }, 200);
    return () => clearTimeout(t);
  }, [loadItems]);

  const handleStatusChange = async (id, status) => {
    try {
      const res = await apiFetch(`/api/menu/${id}/status`, {
        method: "PATCH",
        auth: true,
        body: { status },
      });
      toast.success(res.message || `Status updated to ${status}.`);
      setItems((prev) =>
        prev.map((it) => (it.id === id ? { ...it, status } : it))
      );
    } catch (err) {
      toast.error(err.message || "Failed to update status.");
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await apiFetch(`/api/menu/${id}`, {
        method: "DELETE",
        auth: true,
      });
      toast.success(res.message || "Menu item deleted.");
      setItems((prev) => prev.filter((it) => it.id !== id));
    } catch (err) {
      toast.error(err.message || "Delete failed.");
    }
  };

  return (
    <DashboardShell
      user={user}
      title="Manage Menu Items"
      subtitle="Approve, reject, pause, or remove vendor-submitted dishes"
    >
      <div className="mb-6 grid gap-3 rounded-2xl border border-stone-200 bg-white p-4 md:grid-cols-3 dark:border-stone-800 dark:bg-[#1d1815]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-stone-400" />
          <input
            type="text"
            placeholder="Search dish or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#d93829] dark:border-stone-700 dark:bg-stone-900"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-stone-200 bg-stone-50 px-4 py-2.5 text-sm outline-none focus:border-[#d93829] dark:border-stone-700 dark:bg-stone-900"
        >
          <option value="">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="inactive">Inactive</option>
        </select>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-xl border border-stone-200 bg-stone-50 px-4 py-2.5 text-sm outline-none focus:border-[#d93829] dark:border-stone-700 dark:bg-stone-900"
        >
          <option value="">All Categories</option>
          {PIZZA_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="h-48 animate-pulse rounded-2xl bg-stone-200 dark:bg-stone-800" />
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center text-sm text-stone-500 dark:border-stone-700 dark:bg-[#1d1815]">
          No menu items match your filters.
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center dark:border-stone-800 dark:bg-[#1d1815]"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.images?.[0] || "/hero.jpeg"}
                  alt={item.itemName}
                  className="h-20 w-20 shrink-0 rounded-xl object-cover"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-stone-900 dark:text-white">
                      {item.itemName}
                    </h3>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-bold capitalize ${
                        STATUS_STYLES[item.status] || STATUS_STYLES.pending
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-stone-500">
                    {item.category} • ${Number(item.price).toFixed(2)} •{" "}
                    {item.location}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-stone-600 dark:text-stone-300">
                    Vendor:{" "}
                    {item.vendor?.businessName || item.vendor?.name || "Partner"}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {item.status !== "approved" && (
                  <button
                    type="button"
                    onClick={() => handleStatusChange(item.id, "approved")}
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                  >
                    <Check className="h-3.5 w-3.5" />
                    Approve
                  </button>
                )}
                {item.status !== "rejected" && (
                  <button
                    type="button"
                    onClick={() => handleStatusChange(item.id, "rejected")}
                    className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-200"
                  >
                    <X className="h-3.5 w-3.5" />
                    Reject
                  </button>
                )}
                {item.status === "approved" && (
                  <button
                    type="button"
                    onClick={() => handleStatusChange(item.id, "inactive")}
                    className="inline-flex items-center gap-1 rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-bold text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:text-stone-200"
                  >
                    <EyeOff className="h-3.5 w-3.5" />
                    Set Inactive
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-[#d93829] hover:bg-red-100 dark:bg-red-950/40"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardShell>
  );
}

export default function AdminMenuPage() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      {(user) => <AdminMenuManager user={user} />}
    </ProtectedRoute>
  );
}
