"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Save, Upload } from "lucide-react";
import { apiFetch, uploadImage } from "@/lib/api";

export default function ProfileSettingsForm({ user, onUpdated }) {
  const [name, setName] = useState(user.name || "");
  const [image, setImage] = useState(user.image || "");
  const [businessName, setBusinessName] = useState(user.businessName || "");
  const [phone, setPhone] = useState(user.phone || "");
  const [address, setAddress] = useState(user.address || "");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      const url = await uploadImage(file);
      setImage(url);
      toast.success("Profile photo uploaded!");
    } catch (err) {
      toast.error(err.message || "Image upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      toast.error("Name must be at least 2 characters.");
      return;
    }

    try {
      setSaving(true);
      const res = await apiFetch("/api/users/profile", {
        method: "PATCH",
        auth: true,
        body: {
          name: name.trim(),
          image: image.trim(),
          businessName: businessName.trim(),
          phone: phone.trim(),
          address: address.trim(),
        },
      });
      toast.success(res.message || "Profile updated!");
      if (onUpdated && res.user) onUpdated(res.user);
    } catch (err) {
      toast.error(err.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl space-y-5 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-[#1d1815]"
    >
      <div className="flex flex-wrap items-center gap-4 border-b border-stone-100 pb-5 dark:border-stone-800">
        {image ? (
          <img
            src={image}
            alt={name || "Profile"}
            className="h-16 w-16 rounded-full border border-stone-200 object-cover"
          />
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#d93829] text-xl font-extrabold text-white">
            {(name || user.email || "U")[0].toUpperCase()}
          </div>
        )}
        <div>
          <p className="text-base font-bold text-stone-900 dark:text-white">
            {user.email}
          </p>
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
            Role: {user.role}
            {user.role === "vendor"
              ? ` • Plan: ${user.subscriptionPlan || "free"}`
              : ""}
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-stone-300">
            Full Name
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-[#d93829] dark:border-stone-700 dark:bg-stone-900 dark:text-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-stone-300">
            Phone Number
          </label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+880 1700-000000"
            className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-[#d93829] dark:border-stone-700 dark:bg-stone-900 dark:text-white"
          />
        </div>
      </div>

      {user.role === "vendor" && (
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-stone-300">
            Kitchen / Business Name
          </label>
          <input
            type="text"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="Your Pizzeria Name"
            className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-[#d93829] dark:border-stone-700 dark:bg-stone-900 dark:text-white"
          />
        </div>
      )}

      <div>
        <label className="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-stone-300">
          Default Delivery / Kitchen Address
        </label>
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Street, Area, City"
          className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-[#d93829] dark:border-stone-700 dark:bg-stone-900 dark:text-white"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-stone-300">
          Profile Image URL or Upload
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            type="url"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="https://i.ibb.co/..."
            className="flex-1 rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-[#d93829] dark:border-stone-700 dark:bg-stone-900 dark:text-white"
          />
          <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-stone-300 bg-stone-50 px-4 py-2.5 text-xs font-bold text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200">
            <Upload className="h-4 w-4" />
            {uploading ? "Uploading..." : "Upload Photo"}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              disabled={uploading}
              onChange={handleImageUpload}
            />
          </label>
        </div>
      </div>

      <button
        type="submit"
        disabled={saving || uploading}
        className="inline-flex items-center gap-2 rounded-xl bg-[#d93829] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#b92b1e] disabled:opacity-60"
      >
        <Save className="h-4 w-4" />
        {saving ? "Saving..." : "Save Changes"}
      </button>
    </form>
  );
}
