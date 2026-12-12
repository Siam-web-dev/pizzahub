"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import { authClient } from "@/lib/auth-client";
import { apiFetch, clearCachedToken } from "@/lib/api";
import { getDashboardHomeByRole } from "@/lib/constants";

function SignInFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams.get("redirect");

  const [showPassword, setShowPassword] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values) => {
    try {
      clearCachedToken();
      const { error } = await authClient.signIn.email({
        email: values.email.trim(),
        password: values.password,
      });

      if (error) {
        toast.error(error.message || "Invalid email or password.");
        return;
      }

      const me = await apiFetch("/api/users/me", { auth: true });
      toast.success(`Welcome back, ${me.user?.name || "Pizza Lover"}!`);

      if (redirectTarget && redirectTarget.startsWith("/")) {
        router.push(redirectTarget);
      } else {
        router.push(getDashboardHomeByRole(me.user?.role));
      }
      router.refresh();
    } catch (err) {
      toast.error(err.message || "Unable to sign in.");
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setGoogleLoading(true);
      clearCachedToken();
      await authClient.signIn.social({
        provider: "google",
        callbackURL: redirectTarget || "/dashboard",
      });
    } catch (err) {
      setGoogleLoading(false);
      toast.error(err.message || "Google sign-in failed.");
    }
  };

  return (
    <div className="mx-auto w-full max-w-md rounded-3xl border border-stone-200 bg-white p-8 shadow-sm dark:border-stone-800 dark:bg-[#1d1815]">
      <div className="text-center">
        <div className="relative mx-auto h-14 w-14 overflow-hidden rounded-full border border-amber-200">
          <Image src="/logo.jpeg" alt="PizzaHub" fill sizes="56px" className="object-cover" />
        </div>
        <h1 className="mt-4 text-2xl font-extrabold text-stone-900 dark:text-white">
          Sign In to PizzaHub
        </h1>
        <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
          Order fresh artisan pizzas or manage your kitchen dashboard.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-7 space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-stone-300">
            Email Address
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-stone-400" />
            <input
              type="email"
              placeholder="you@example.com"
              {...register("email", {
                required: "Email is required.",
              })}
              className="w-full rounded-xl border border-stone-300 bg-stone-50 py-2.5 pl-10 pr-4 text-sm text-stone-900 outline-none focus:border-[#d93829] focus:bg-white dark:border-stone-700 dark:bg-stone-900 dark:text-white dark:focus:bg-stone-800 dark:focus:text-white"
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
              placeholder="••••••••"
              {...register("password", {
                required: "Password is required.",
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

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-[#d93829] py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#b92b1e] disabled:opacity-60"
        >
          {isSubmitting ? "Signing In..." : "Sign In"}
        </button>
      </form>

      <div className="my-5 flex items-center gap-3">
        <div className="h-px flex-1 bg-stone-200 dark:bg-stone-700" />
        <span className="text-xs font-semibold uppercase text-stone-400">or</span>
        <div className="h-px flex-1 bg-stone-200 dark:bg-stone-700" />
      </div>

      <button
        type="button"
        onClick={handleGoogleLogin}
        disabled={googleLoading}
        className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-stone-300 bg-white py-2.5 text-sm font-semibold text-stone-800 transition hover:bg-stone-50 disabled:opacity-60 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:hover:bg-stone-800"
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24">
          <path
            fill="#EA4335"
            d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.6 2.8C6.1 7.2 8.8 5 12 5z"
          />
          <path
            fill="#4285F4"
            d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.7z"
          />
          <path
            fill="#FBBC05"
            d="M5.2 14.8c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3L1.6 7.4C.6 9.4 0 11.6 0 12.5s.6 3.1 1.6 5.1l3.6-2.8z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.2 0-5.9-2.2-6.8-5.1l-3.6 2.8C3.5 21.4 7.4 24 12 24z"
          />
        </svg>
        {googleLoading ? "Connecting..." : "Continue with Google"}
      </button>

      <p className="mt-6 text-center text-sm text-stone-600 dark:text-stone-400">
        Don&apos;t have an account?{" "}
        <Link href="/auth/sign-up" className="font-bold text-[#d93829] hover:underline">
          Create one
        </Link>
      </p>
    </div>
  );
}

export default function SignInPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <Suspense fallback={<div className="h-96 w-full max-w-md animate-pulse rounded-3xl bg-stone-200" />}>
          <SignInFormContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
