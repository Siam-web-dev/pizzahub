"use client";

import { useState } from "react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import DashboardShell from "@/components/dashboard/DashboardShell";
import ProfileSettingsForm from "@/components/dashboard/ProfileSettingsForm";

export default function CustomerProfilePage() {
  const [updatedUser, setUpdatedUser] = useState(null);

  return (
    <ProtectedRoute allowedRoles={["customer"]}>
      {(user) => (
        <DashboardShell
          user={updatedUser || user}
          title="Profile Settings"
          subtitle="Manage your contact info and delivery address"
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
