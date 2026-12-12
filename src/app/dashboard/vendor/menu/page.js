"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { Edit3, Eye, EyeOff, PlusCircle, Trash2, X } from "lucide-react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import DashboardShell from "@/components/dashboard/DashboardShell";
import { apiFetch } from "@/lib/api";
import { PIZZA_CATEGORIES, STATUS_STYLES } from "@/lib/constants";

function VendorMenuManager({ user }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    async function initItems() {
      try {
        const res = await apiFetch("/api/menu/vendor/my-items", { auth: true });
        if (active) setItems(res.items || []);
      } catch (err) {
        if (active) toast.error(err.message || "Failed to load your menu items.");
      } finally {
        if (active) setLoading(false);
      }
    }
    initItems();
    return () => {
      active = false;
    };
  }, []);

  const handleToggleAvailability = async (item) => {
    const nextStatus = item.status === "approved" ? "inactive" : "approved";
    try {
      const res = await apiFetch(`/api/menu/${item.id}/availability`, {
        method: "PATCH",
        auth: true,
        body: { status: nextStatus },
      });
      toast.success(res.message || "Availability updated.");
      setItems((prev) => prev.map((it) => (it.id === item.id ? res.item : it)));
    } catch (err) {
      toast.error(err.message || "Could not toggle availability.");
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await apiFetch(`/api/menu/${id}`, {
        method: "DELETE",
        auth: true,
      });
      toast.success(res.message || "Item deleted.");
      setItems((prev) => prev.filter((it) => it.id !== id));
    } catch (err) {
      toast.error(err.message || "Failed to delete item.");
    }
  };

  const handleEditSave = async (e) => {
    e.preventDefault();
    if (!editingItem) return;

    try {
      setSaving(true);
      const res = await apiFetch(`/api/menu/${editingItem.id}`, {
        method: "PATCH",
        auth: true,
        body: {
          itemName: editingItem.itemName,
          category: editingItem.category,
          price: Number(editingItem.price),
          location: editingItem.location,
          description: editingItem.description,
        },
      });
      toast.success(res.message || "Menu item updated!");
      setItems((prev) =>
        prev.map((it) => (it.id === editingItem.id ? res.item : it))
      );
      setEditingItem(null);
    } catch (err) {
      toast.error(err.message || "Update failed.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardShell
      user={user}
      title="My Menu Items"
      subtitle="Manage pricing, details, availability, and approval status"
    >
      <div className="mb-6 flex justify-end">
        <Link
          href="/dashboard/vendor/add-item"
          className="inline-flex items-center gap-2 rounded-xl bg-[#d93829] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#b92b1e]"
        >
          <PlusCircle className="h-4 w-4" />
          Add New Item
        </Link>
      </div>

      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className="h-28 animate-pulse rounded-2xl bg-stone-200 dark:bg-stone-800" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center dark:border-stone-700 dark:bg-[#1d1815]">
          <p className="text-base font-bold text-stone-800 dark:text-white">
            No menu items added yet.
          </p>
          <Link
            href="/dashboard/vendor/add-item"
            className="mt-4 inline-block rounded-full bg-[#d93829] px-6 py-2.5 text-sm font-bold text-white"
          >
            Submit Your First Pizza
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-stone-800 dark:bg-[#1d1815]"
            >
              <div className="flex gap-4">
                <img
                  src={item.images?.[0] || "/hero.jpeg"}
                  alt={item.itemName}
                  className="h-24 w-24 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="truncate text-base font-bold text-stone-900 dark:text-white">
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
                  <p className="mt-1 text-xs font-semibold text-stone-500">
                    {item.category} • {item.location}
                  </p>
                  <p className="mt-1 text-base font-extrabold text-[#d93829]">
                    ${Number(item.price).toFixed(2)}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-stone-500">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-stone-100 pt-3 dark:border-stone-800">
                <Link
                  href={`/menu/${item.id}`}
                  className="inline-flex items-center gap-1 rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-bold text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:text-stone-200"
                >
                  <Eye className="h-3.5 w-3.5" />
                  View
                </Link>

                <button
                  type="button"
                  onClick={() => setEditingItem({ ...item })}
                  className="inline-flex items-center gap-1 rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-bold text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:text-stone-200"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  Edit
                </button>

                {["approved", "inactive"].includes(item.status) && (
                  <button
                    type="button"
                    onClick={() => handleToggleAvailability(item)}
                    className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-200"
                  >
                    {item.status === "approved" ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" />
                        Set Inactive
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" />
                        Set Active
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="ml-auto inline-flex items-center gap-1 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-[#d93829] hover:bg-red-100 dark:bg-red-950/40"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleEditSave}
            className="w-full max-w-md space-y-4 rounded-3xl border border-stone-200 bg-white p-6 shadow-xl dark:border-stone-800 dark:bg-[#1d1815]"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-stone-900 dark:text-white">
                Edit Menu Item
              </h2>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="rounded-full p-1 text-stone-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-stone-600">
                Item Name
              </label>
              <input
                type="text"
                required
                value={editingItem.itemName}
                onChange={(e) =>
                  setEditingItem((prev) => ({ ...prev, itemName: e.target.value }))
                }
                className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3 py-2 text-sm dark:border-stone-700 dark:bg-stone-900"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-stone-600">
                  Category
                </label>
                <select
                  value={editingItem.category}
                  onChange={(e) =>
                    setEditingItem((prev) => ({
                      ...prev,
                      category: e.target.value,
                    }))
                  }
                  className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3 py-2 text-sm dark:border-stone-700 dark:bg-stone-900"
                >
                  {PIZZA_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-stone-600">
                  Price (USD)
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={editingItem.price}
                  onChange={(e) =>
                    setEditingItem((prev) => ({ ...prev, price: e.target.value }))
                  }
                  className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3 py-2 text-sm dark:border-stone-700 dark:bg-stone-900"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-stone-600">
                Location
              </label>
              <input
                type="text"
                required
                value={editingItem.location}
                onChange={(e) =>
                  setEditingItem((prev) => ({ ...prev, location: e.target.value }))
                }
                className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3 py-2 text-sm dark:border-stone-700 dark:bg-stone-900"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-stone-600">
                Description
              </label>
              <textarea
                rows={3}
                required
                value={editingItem.description}
                onChange={(e) =>
                  setEditingItem((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
                className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3 py-2 text-sm dark:border-stone-700 dark:bg-stone-900"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-xl bg-[#d93829] py-2.5 text-sm font-bold text-white disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </div>
      )}
    </DashboardShell>
  );
}

export default function VendorMenuPage() {
  return (
    <ProtectedRoute allowedRoles={["vendor"]}>
      {(user) => <VendorMenuManager user={user} />}
    </ProtectedRoute>
  );
}
