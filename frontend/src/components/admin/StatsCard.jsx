import React from "react";

export default function StatsCard({ title, value, icon, description }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
      <div className="space-y-1">
        <span className="text-sm font-semibold text-zinc-400">{title}</span>
        <h3 className="text-3xl font-extrabold text-zinc-100">{value}</h3>
        {description && <p className="text-xs text-zinc-500">{description}</p>}
      </div>
      <div className="p-4 bg-emerald-500/10 rounded-xl text-emerald-500">
        {icon}
      </div>
    </div>
  );
}
