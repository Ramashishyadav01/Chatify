import React, { useEffect, useState } from "react";
import { useAdminStore } from "../store/useAdminStore";
import StatsCard from "../components/admin/StatsCard";
import UsersTable from "../components/admin/UsersTable";
import { Users, UserCheck, MessageSquare, ShieldAlert, RefreshCw, Search } from "lucide-react";

export default function AdminDashboard() {
  const { stats, users, isAdminLoading, getStats, getUsers, blockUser, unblockUser, deleteUser } = useAdminStore();
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    getStats();
    getUsers();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    getUsers(searchTerm);
  };

  const handleRefresh = () => {
    getStats();
    getUsers(searchTerm);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-zinc-950 p-6 md:p-12 text-zinc-100">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Admin Dashboard</h1>
            <p className="text-zinc-500 text-sm">System administration, telemetry, and moderator operations</p>
          </div>
          <button
            onClick={handleRefresh}
            className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl hover:bg-zinc-800 transition active:scale-95 text-zinc-300"
            title="Refresh dashboard data"
          >
            <RefreshCw className={`w-5 h-5 ${isAdminLoading ? "animate-spin" : ""}`} />
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total Users"
            value={stats?.totalUsers ?? 0}
            icon={<Users className="w-6 h-6" />}
            description="All registered user profiles"
          />
          <StatsCard
            title="Active Users"
            value={stats?.activeUsers ?? 0}
            icon={<UserCheck className="w-6 h-6" />}
            description="Users currently online"
          />
          <StatsCard
            title="Total Messages"
            value={stats?.totalMessages ?? 0}
            icon={<MessageSquare className="w-6 h-6" />}
            description="Text & media messages sent"
          />
          <StatsCard
            title="Total Groups"
            value={stats?.totalGroups ?? 0}
            icon={<ShieldAlert className="w-6 h-6" />}
            description="Multi-user group chat rooms"
          />
        </div>

        {/* Users Management Grid */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h2 className="text-xl font-bold">Registered Users</h2>
            
            {/* Search Input */}
            <form onSubmit={handleSearchSubmit} className="flex gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-80">
                <input
                  type="text"
                  placeholder="Search by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-emerald-500 transition text-sm"
                />
                <Search className="absolute left-3.5 top-3 w-4 h-4 text-zinc-500" />
              </div>
              <button
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-700 active:scale-95 px-4 py-2 rounded-xl text-white font-bold text-sm shadow-md transition"
              >
                Search
              </button>
            </form>
          </div>

          <UsersTable
            users={users}
            onBlock={blockUser}
            onUnblock={unblockUser}
            onDelete={deleteUser}
          />
        </div>
      </div>
    </div>
  );
}
