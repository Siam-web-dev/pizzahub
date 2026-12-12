"use client";

import { useState } from "react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import DashboardShell from "@/components/dashboard/DashboardShell";
import ProfileSettingsForm from "@/components/dashboard/ProfileSettingsForm";

export default function VendorProfilePage() {
  const [updatedUser, setUpdatedUser] = useState(null);

  return (
    <ProtectedRoute allowedRoles={["vendor"]}>
      {(user) => (
        <DashboardShell
          user={updatedUser || user}
          title="Kitchen Profile Settings"
          subtitle="Manage your restaurant name, contact info, and photo"
        >
          <ProfileSettingsForm
            user={updatedUser || user}
            onUpdated={(u) => setUpdatedUser(u)}
          />
        </DashboardShell>
      )}
    </ProtectedRoute>
  );
}
