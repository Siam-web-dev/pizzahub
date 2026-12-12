"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";
import { getDashboardHomeByRole } from "@/lib/constants";

export default function ProtectedRoute({ children, allowedRoles = null }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const [verifiedUser, setVerifiedUser] = useState(null);
  const [checking, setChecking] = useState(true);

  const rolesKey = Array.isArray(allowedRoles) ? allowedRoles.join(",") : "";

  useEffect(() => {
    let active = true;

    async function verifyUser() {
      if (isPending) return;

      if (!session?.user) {
        if (active) {
          setChecking(false);
          router.replace(`/auth/sign-in?redirect=${encodeURIComponent(pathname)}`);
        }
        return;
      }

      try {
        const res = await apiFetch("/api/users/me", { auth: true });
        if (!active) return;

        const serverUser = res.user;
        const allowedList = rolesKey ? rolesKey.split(",") : null;
        if (allowedList && !allowedList.includes(serverUser.role)) {
          toast.error("You do not have access to that section.");
          router.replace(getDashboardHomeByRole(serverUser.role));
          return;
        }

        setVerifiedUser(serverUser);
        setChecking(false);
      } catch (err) {
        if (!active) return;
        toast.error(err.message || "Session verification failed.");
        router.replace(`/auth/sign-in?redirect=${encodeURIComponent(pathname)}`);
      }
    }

    verifyUser();
    return () => {
      active = false;
    };
  }, [isPending, session?.user, pathname, router, rolesKey]);

  if (isPending || checking || !verifiedUser) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="w-full max-w-md space-y-4 rounded-2xl border border-stone-200 bg-white p-8 shadow-sm dark:border-stone-800 dark:bg-[#1d1815]">
          <div className="h-6 w-1/2 animate-pulse rounded bg-stone-200 dark:bg-stone-700" />
          <div className="h-4 w-full animate-pulse rounded bg-stone-100 dark:bg-stone-800" />
          <div className="h-4 w-3/4 animate-pulse rounded bg-stone-100 dark:bg-stone-800" />
        </div>
      </div>
    );
  }

  return typeof children === "function" ? children(verifiedUser) : children;
}
