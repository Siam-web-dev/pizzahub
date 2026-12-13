"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Eye, EyeOff, Lock, Mail, Store, Upload, User } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import { authClient } from "@/lib/auth-client";
import { apiFetch, clearCachedToken, uploadImage } from "@/lib/api";
import { getDashboardHomeByRole } from "@/lib/constants";

export default function SignUpPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [googleLoading, setGoogleLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      role: "customer",
      businessName: "",
      image: "",
    },
  });

  const selectedRole = watch("role");

  const onSubmit = async (values) => {
    try {
      clearCachedToken();
      const safeRole = values.role === "vendor" ? "vendor" : "customer";

      const { error } = await authClient.signUp.email({
        email: values.email.trim(),
        password: values.password,
        name: values.name.trim(),
        role: safeRole,
        businessName:
          safeRole === "vendor" ? values.businessName?.trim() || "" : "",
        image: values.image?.trim() || undefined,
      });

      if (error) {
        toast.error(error.message || "Registration failed.");
        return;
      }

      // If user chose a local image file, upload it via ImgBB endpoint now that session is active
      if (selectedFile) {
        try {
          const uploadedUrl = await uploadImage(selectedFile);
          await apiFetch("/api/users/profile", {
            method: "PATCH",
            auth: true,
            body: { image: uploadedUrl },
          });
        } catch {
          toast.error("Account created, but profile image upload failed.");
        }
      }

      toast.success("Account created successfully!");
      router.push(getDashboardHomeByRole(safeRole));
      router.refresh();
    } catch (err) {
      toast.error(err.message || "Could not create account.");
    }
  };

  const handleGoogleSignUp = async () => {
    try {
      setGoogleLoading(true);
      clearCachedToken();
      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/dashboard",
      });
    } catch (err) {
      setGoogleLoading(false);
      toast.error(err.message || "Google sign-up failed.");
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="mx-auto w-full max-w-lg rounded-3xl border border-stone-200 bg-white p-8 shadow-sm dark:border-stone-800 dark:bg-[#1d1815]">
          <div className="text-center">
            <div className="relative mx-auto h-14 w-14 overflow-hidden rounded-full border border-amber-200">
              <Image src="/logo.jpeg" alt="PizzaHub" fill sizes="56px" className="object-cover" />
            </div>
            <h1 className="mt-4 text-2xl font-extrabold text-stone-900 dark:text-white">
              Create Your PizzaHub Account
            </h1>
            <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
              Join as a hungry customer or a local pizzeria vendor.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-7 space-y-4">
            {/* Role selection */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-stone-700 dark:text-stone-300">
                Account Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: "customer", label: "Customer", desc: "Browse & order pizzas" },
                  { value: "vendor", label: "Vendor", desc: "Sell pizzas & manage orders" },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setValue("role", opt.value)}
                    className={`rounded-xl border p-3 text-left transition ${
                      selectedRole === opt.value
                        ? "border-[#d93829] bg-red-50/70 dark:bg-red-950/30"
                        : "border-stone-200 bg-stone-50 hover:border-stone-300 dark:border-stone-700 dark:bg-stone-900"
                    }`}
                  >
                    <p className="text-sm font-bold text-stone-900 dark:text-white">
                      {opt.label}
                    </p>
                    <p className="text-xs text-stone-500 dark:text-stone-400">
                      {opt.desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-stone-300">
                Full Name
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-stone-400" />
                <input
                  type="text"
                  placeholder="John Doe"
                  {...register("name", {
                    required: "Full name is required.",
                    minLength: { value: 2, message: "Enter at least 2 characters." },
                  })}
                  className="w-full rounded-xl border border-stone-300 bg-stone-50 py-2.5 pl-10 pr-4 text-sm text-stone-900 outline-none focus:border-[#d93829] dark:focus:bg-stone-800 dark:focus:text-white dark:bg-stone-900 dark:text-white"
                />
              </div>
              {errors.name && (
                <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
              )}
            </div>

            {selectedRole === "vendor" && (
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-stone-300">
                  Kitchen / Restaurant Name
                </label>
                <div className="relative">
                  <Store className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-stone-400" />
                  <input
                    type="text"
                    placeholder="Napoli Wood-Fired Kitchen"
                    {...register("businessName", {
                      required:
                        selectedRole === "vendor"
                          ? "Restaurant name is required for vendors."
                          : false,
                    })}
                    className="w-full rounded-xl border border-stone-300 bg-stone-50 py-2.5 pl-10 pr-4 text-sm text-stone-900 outline-none focus:border-[#d93829]  dark:focus:bg-stone-800 dark:focus:text-white dark:bg-stone-900 dark:text-white"
                  />
                </div>
                {errors.businessName && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.businessName.message}
                  </p>
                )}
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-stone-300">
                Email Address
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-stone-400" />
                <input
                  type="email"
                  placeholder="you@example.com"
                  {...register("email", { required: "Email is required." })}
                  className="w-full rounded-xl border border-stone-300 bg-stone-50 py-2.5 pl-10 pr-4 text-sm text-stone-900 outline-none focus:border-[#d93829] dark:focus:bg-stone-800 dark:focus:text-white dark:bg-stone-900 dark:text-white"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-stone-300">
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-stone-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Min 6 chars, 1 uppercase & 1 lowercase"
                  {...register("password", {
                    required: "Password is required.",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters.",
                    },
                    validate: {
                      hasUpper: (val) =>
                        /[A-Z]/.test(val) ||
                        "Password must include at least one uppercase letter.",
                      hasLower: (val) =>
                        /[a-z]/.test(val) ||
                        "Password must include at least one lowercase letter.",
                    },
                  })}
                  className="w-full rounded-xl border border-stone-300 bg-stone-50 py-2.5 pl-10 pr-10 text-sm text-stone-900 outline-none focus:border-[#d93829] dark:focus:bg-stone-800 dark:focus:text-white dark:bg-stone-900 dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-3 text-stone-400 hover:text-stone-700"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>
              )}
            </div>

            {/* Optional profile image */}
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-stone-300">
                Profile Image <span className="font-normal text-stone-400">(Optional)</span>
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="url"
                  placeholder="https://... or upload file"
                  {...register("image")}
                  className="flex-1 rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-[#d93829] focus:bg-white dark:border-stone-700 dark:bg-stone-900 dark:text-white"
                />
                <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-stone-300 bg-stone-50 px-4 py-2.5 text-xs font-semibold text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200">
                  <Upload className="h-3.5 w-3.5" />
                  {selectedFile ? selectedFile.name.slice(0, 14) : "Upload File"}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                  />
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-[#d93829] py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#b92b1e] disabled:opacity-60"
            >
              {isSubmitting ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-stone-200 dark:bg-stone-700" />
            <span className="text-xs font-semibold uppercase text-stone-400">or</span>
            <div className="h-px flex-1 bg-stone-200 dark:bg-stone-700" />
          </div>

          <button
            type="button"
            onClick={handleGoogleSignUp}
            disabled={googleLoading}
            className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-stone-300 bg-white py-2.5 text-sm font-semibold text-stone-800 transition hover:bg-stone-50 disabled:opacity-60 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:hover:bg-stone-800"
          >
            {googleLoading ? "Connecting..." : "Continue with Google (Customer)"}
          </button>

          <p className="mt-6 text-center text-sm text-stone-600 dark:text-stone-400">
            Already have an account?{" "}
            <Link href="/auth/sign-in" className="font-bold text-[#d93829] hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
