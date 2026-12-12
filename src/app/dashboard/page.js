"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import { getDashboardHomeByRole } from "@/lib/constants";

function DashboardRedirector({ user }) {
  const router = useRouter();

  useEffect(() => {
    router.replace(getDashboardHomeByRole(user.role));
  }, [router, user.role]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <p className="text-sm font-semibold text-stone-500">
        Redirecting to your dashboard...
      </p>
    </div>
  );
}

export default function DashboardIndexPage() {
  return (
    <ProtectedRoute>
      {(user) => <DashboardRedirector user={user} />}
    </ProtectedRoute>
  );
}
