"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { PlusCircle, Trash2, Upload } from "lucide-react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import DashboardShell from "@/components/dashboard/DashboardShell";
import { apiFetch, uploadImage } from "@/lib/api";
import { PIZZA_CATEGORIES } from "@/lib/constants";

function AddMenuItemForm({ user }) {
  const router = useRouter();
  const [itemName, setItemName] = useState("");
  const [category, setCategory] = useState(PIZZA_CATEGORIES[0]);
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleImageFiles = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    try {
      setUploading(true);
      const uploadedUrls = [];
      for (const file of files) {
        const url = await uploadImage(file);
        uploadedUrls.push(url);
      }
      setImages((prev) => [...prev, ...uploadedUrls]);
      toast.success("Image uploaded to ImgBB!");
    } catch (err) {
      toast.error(err.message || "ImgBB upload failed.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (images.length === 0) {
      toast.error("Please upload at least one item image.");
      return;
    }

    try {
      setSubmitting(true);
      const res = await apiFetch("/api/menu", {
        method: "POST",
        auth: true,
        body: {
          itemName: itemName.trim(),
          category,
          description: description.trim(),
          price: Number(price),
          location: location.trim(),
          images,
        },
      });
      toast.success(res.message || "Menu item submitted for approval!");
      router.push("/dashboard/vendor/menu");
    } catch (err) {
      toast.error(err.message || "Failed to add menu item.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardShell
      user={user}
      title="Add Menu Item"
      subtitle="Submit a new pizza or dish for admin approval"
    >
      {user.subscriptionPlan !== "premium" && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-900/40 dark:bg-amber-950/30 dark:text-amber-200">
          <span>
            You are on the <strong>Free Plan</strong> (maximum 3 active/pending
            menu items).
          </span>
          <Link
            href="/dashboard/vendor/subscription"
            className="rounded-full bg-amber-400 px-4 py-1.5 text-xs font-bold text-stone-950"
          >
            Upgrade to Unlimited
          </Link>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="max-w-2xl space-y-5 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-[#1d1815]"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-stone-300">
              Item Name
            </label>
            <input
              type="text"
              required
              placeholder="Margherita Verace DOP"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-[#d93829] dark:border-stone-700 dark:bg-stone-900 dark:text-white"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-stone-300">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-[#d93829] dark:border-stone-700 dark:bg-stone-900 dark:text-white"
            >
              {PIZZA_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-stone-300">
              Price (USD)
            </label>
            <input
              type="number"
              step="0.01"
              min="0.5"
              required
              placeholder="16.50"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-[#d93829] dark:border-stone-700 dark:bg-stone-900 dark:text-white"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-stone-300">
              Restaurant Location
            </label>
            <input
              type="text"
              required
              placeholder="Banani, Dhaka"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-[#d93829] dark:border-stone-700 dark:bg-stone-900 dark:text-white"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-stone-300">
            Description
          </label>
          <textarea
            rows={4}
            required
            placeholder="72-hour cold-fermented dough, crushed San Marzano tomatoes, fresh mozzarella & basil..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-[#d93829] dark:border-stone-700 dark:bg-stone-900 dark:text-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-stone-300">
            Item Images (ImgBB Upload)
          </label>
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-stone-300 bg-stone-50 p-6 text-center transition hover:border-[#d93829] dark:border-stone-700 dark:bg-stone-900">
            <Upload className="h-6 w-6 text-[#d93829]" />
            <span className="mt-2 text-sm font-semibold text-stone-700 dark:text-stone-200">
              {uploading
                ? "Uploading to ImgBB..."
                : "Click to upload pizza image(s)"}
            </span>
            <span className="mt-1 text-xs text-stone-500">
              PNG, JPG or WEBP up to 5 MB each
            </span>
            <input
              type="file"
              accept="image/*"
              multiple
              disabled={uploading}
              onChange={handleImageFiles}
              className="hidden"
            />
          </label>

          {images.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-3">
              {images.map((url, idx) => (
                <div
                  key={`${url}-${idx}`}
                  className="relative h-24 w-24 overflow-hidden rounded-xl border border-stone-200"
                >
                  <img
                    src={url}
                    alt={`Uploaded ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="absolute right-1 top-1 rounded-full bg-black/70 p-1 text-white hover:bg-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting || uploading}
          className="inline-flex items-center gap-2 rounded-xl bg-[#d93829] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#b92b1e] disabled:opacity-60"
        >
          <PlusCircle className="h-4 w-4" />
          {submitting ? "Submitting..." : "Submit Menu Item"}
        </button>
      </form>
    </DashboardShell>
  );
}

export default function AddMenuItemPage() {
  return (
    <ProtectedRoute allowedRoles={["vendor"]}>
      {(user) => <AddMenuItemForm user={user} />}
    </ProtectedRoute>
  );
}
