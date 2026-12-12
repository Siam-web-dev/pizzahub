"use client";

import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Ban, CheckCircle, Search } from "lucide-react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import DashboardShell from "@/components/dashboard/DashboardShell";
import { apiFetch } from "@/lib/api";

function AdminUsersManager({ user }) {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState("");

  const loadUsers = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (roleFilter) params.set("role", roleFilter);
      const res = await apiFetch(`/api/users?${params.toString()}`, {
        auth: true,
      });
      setUsers(res.users || []);
    } catch (err) {
      toast.error(err.message || "Failed to load users.");
    } finally {
      setLoading(false);
    }
  }, [search, roleFilter]);

  useEffect(() => {
    const t = setTimeout(() => {
      loadUsers();
    }, 200);
    return () => clearTimeout(t);
  }, [loadUsers]);

  const handleToggleBlock = async (target) => {
    const action = target.isBlocked ? "unblock" : "block";
    try {
      setUpdatingId(target.id);
      const res = await apiFetch(`/api/users/${target.id}/${action}`, {
        method: "PATCH",
        auth: true,
      });
      toast.success(res.message || `User ${action}ed.`);
      setUsers((prev) =>
        prev.map((u) => (u.id === target.id ? res.user : u))
      );
    } catch (err) {
      toast.error(err.message || "Action failed.");
    } finally {
      setUpdatingId("");
    }
  };

  return (
    <DashboardShell
      user={user}
      title="Manage Users"
      subtitle="Search accounts, filter by role, and moderate platform access"
    >
      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-4 sm:flex-row dark:border-stone-800 dark:bg-[#1d1815]">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-stone-400" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#d93829] dark:border-stone-700 dark:bg-stone-900"
          />
        </div>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="rounded-xl border border-stone-200 bg-stone-50 px-4 py-2.5 text-sm outline-none focus:border-[#d93829] dark:border-stone-700 dark:bg-stone-900"
        >
          <option value="">All Roles</option>
          <option value="customer">Customer</option>
          <option value="vendor">Vendor</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {loading ? (
        <div className="h-48 animate-pulse rounded-2xl bg-stone-200 dark:bg-stone-800" />
      ) : users.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center text-sm text-stone-500 dark:border-stone-700 dark:bg-[#1d1815]">
          No users match your search.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-[#1d1815]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-stone-200 bg-stone-50 text-xs uppercase text-stone-500 dark:border-stone-800 dark:bg-stone-900">
              <tr>
                <th className="px-5 py-3.5">User</th>
                <th className="px-5 py-3.5">Role</th>
                <th className="px-5 py-3.5">Plan</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="px-5 py-4">
                    <p className="font-bold text-stone-900 dark:text-white">
                      {u.name || "Unnamed"}
                    </p>
                    <p className="text-xs text-stone-500">{u.email}</p>
                  </td>
                  <td className="px-5 py-4 capitalize font-semibold">
                    {u.role}
                  </td>
                  <td className="px-5 py-4 capitalize text-stone-500">
                    {u.role === "vendor" ? u.subscriptionPlan || "free" : "—"}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        u.isBlocked
                          ? "bg-red-100 text-red-700"
                          : "bg-emerald-100 text-emerald-700"
                      }`}
                    >
                      {u.isBlocked ? "Blocked" : "Active"}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    {u.role !== "admin" && u.id !== user.id ? (
                      <button
                        type="button"
                        disabled={updatingId === u.id}
                        onClick={() => handleToggleBlock(u)}
                        className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold ${
                          u.isBlocked
                            ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                            : "bg-red-50 text-[#d93829] hover:bg-red-100"
                        }`}
                      >
                        {u.isBlocked ? (
                          <>
                            <CheckCircle className="h-3.5 w-3.5" />
                            Unblock
                          </>
                        ) : (
                          <>
                            <Ban className="h-3.5 w-3.5" />
                            Block
                          </>
                        )}
                      </button>
                    ) : (
                      <span className="text-xs text-stone-400">Protected</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardShell>
  );
}

export default function AdminUsersPage() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      {(user) => <AdminUsersManager user={user} />}
    </ProtectedRoute>
  );
}
