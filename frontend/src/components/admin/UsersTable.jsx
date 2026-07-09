import React from "react";
import { ShieldAlert, ShieldCheck, Trash2 } from "lucide-react";

export default function UsersTable({ users, onBlock, onUnblock, onDelete }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-zinc-800/50 border-b border-zinc-800 text-zinc-400 text-xs font-semibold uppercase tracking-wider">
              <th className="px-6 py-4">User</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Created At</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800 text-zinc-300 text-sm">
            {users.length > 0 ? (
              users.map((user) => (
                <tr key={user._id} className="hover:bg-zinc-850 transition">
                  <td className="px-6 py-4 flex items-center gap-3">
                    <img
                      src={user.profilePic || "/avatar.png"}
                      alt={user.fullName}
                      className="w-10 h-10 rounded-full object-cover border border-zinc-800"
                    />
                    <div>
                      <h4 className="font-bold text-zinc-100">{user.fullName}</h4>
                      <p className="text-zinc-500 text-xs">{user.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {user.isBlocked ? (
                      <span className="px-3 py-1 bg-rose-500/10 text-rose-500 border border-rose-500/20 text-xs rounded-full font-semibold">
                        Blocked
                      </span>
                    ) : user.status === "online" ? (
                      <span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-xs rounded-full font-semibold">
                        Online
                      </span>
                    ) : (
                      <span className="px-3 py-1 bg-zinc-850 text-zinc-500 border border-zinc-800 text-xs rounded-full font-semibold">
                        Offline
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-zinc-500">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-3">
                      {user.isBlocked ? (
                        <button
                          onClick={() => onUnblock(user._id)}
                          title="Unblock User"
                          className="p-2 hover:bg-emerald-500/10 text-emerald-500 hover:text-emerald-400 rounded-lg transition"
                        >
                          <ShieldCheck className="w-5 h-5" />
                        </button>
                      ) : (
                        <button
                          onClick={() => onBlock(user._id)}
                          title="Block User"
                          className="p-2 hover:bg-rose-500/10 text-rose-500 hover:text-rose-400 rounded-lg transition"
                        >
                          <ShieldAlert className="w-5 h-5" />
                        </button>
                      )}
                      <button
                        onClick={() => onDelete(user._id)}
                        title="Delete User"
                        className="p-2 hover:bg-rose-500/10 text-rose-500 hover:text-rose-400 rounded-lg transition"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="px-6 py-8 text-center text-zinc-500">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
