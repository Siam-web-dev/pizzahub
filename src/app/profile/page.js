"use client";

import { useState } from "react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import ProfileSettingsForm from "@/components/dashboard/ProfileSettingsForm";

export default function ProfilePage() {
  const [updatedUser, setUpdatedUser] = useState(null);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold text-stone-900 dark:text-white">
          Profile Settings
        </h1>
        <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
          Update your personal details and profile photo.
        </p>

        <div className="mt-8">
          <ProtectedRoute>
            {(user) => (
              <ProfileSettingsForm
                user={updatedUser || user}
                onUpdated={(u) => setUpdatedUser(u)}
              />
            )}
          </ProtectedRoute>
        </div>
      </main>
      <Footer />
    </div>
  );
}
