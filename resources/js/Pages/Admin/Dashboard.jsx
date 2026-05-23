import React from "react";
import { Head, Link, router } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import {
    Users,
    Calendar,
    Plus,
    Clock,
    TrendingUp,
    ChevronRight,
    Trash2,
    X,
} from "lucide-react";

export default function Dashboard({ activities, stats }) {
    const handleDelete = (id) => {
        if (
            confirm(
                "Are you sure? This will permanently delete the activity and all its data.",
            )
        ) {
            router.delete(route("admin.activities.destroy", id));
        }
    };

    return (
        <div className="min-h-screen bg-[#0B1120] text-gray-100 font-sans">
            <Head title="Admin Dashboard | Command Center" />
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 py-12">
                {/* --- HEADER --- */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
                    <div>
                        <h1 className="text-4xl font-black text-white tracking-tight uppercase">
                            Command{" "}
                            <span className="text-cyan-500">Center</span>
                        </h1>
                        <p className="text-gray-400 mt-1 font-medium">
                            Overview of campus engagements and student
                            participation.
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <Link
                            href={route("admin.teachers.index")}
                            className="bg-slate-800 hover:bg-slate-700 text-white px-5 py-3 rounded-xl font-bold transition flex items-center gap-2 border border-slate-700 text-sm"
                        >
                            <Users size={18} /> Teachers
                        </Link>
                        <Link
                            href={route("admin.activities.create")}
                            className="bg-cyan-600 hover:bg-cyan-500 text-white px-5 py-3 rounded-xl font-bold transition flex items-center gap-2 shadow-lg shadow-cyan-900/40 text-sm"
                        >
                            <Plus size={18} /> New Activity
                        </Link>
                    </div>
                </div>

                {/* --- STATS GRID --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                    <StatCard
                        label="Active Events"
                        val={stats.total_events}
                        color="text-cyan-400"
                        icon={<Calendar size={20} />}
                    />
                    {/* <StatCard
                        label="Pending Requests"
                        val={stats.pending_approvals}
                        color="text-amber-400"
                        icon={<Clock size={20} />}
                    /> */}
                    <StatCard
                        label="Total Enrollment"
                        val={stats.total_registrations}
                        color="text-emerald-400"
                        icon={<TrendingUp size={20} />}
                    />
                </div>

                {/* --- ACTIVITY MANAGEMENT TABLE --- */}
                <div className="bg-[#161E2E] rounded-3xl border border-gray-800 overflow-hidden shadow-2xl">
                    <div className="p-6 border-b border-gray-800 bg-gray-900/20">
                        <h2 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">
                            Activity Management
                        </h2>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-900/50 text-gray-500 text-[10px] uppercase tracking-[0.2em] font-black border-b border-gray-800">
                                    <th className="px-8 py-5">Event Details</th>
                                    <th className="px-8 py-5">
                                        Access Control
                                    </th>
                                    <th className="px-8 py-5">Capacity</th>
                                    <th className="px-8 py-5 text-right">
                                        Management
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800/50">
                                {activities.map((activity) => {
                                    const approvedCount =
                                        activity.approved_participants_count ||
                                        0;
                                    const pendingCount =
                                        activity.pending_requests_count || 0;
                                    const max = activity.max_participants || 0;
                                    const percentage =
                                        max > 0
                                            ? Math.min(
                                                  (approvedCount / max) * 100,
                                                  100,
                                              )
                                            : 0;

                                    return (
                                        <tr
                                            key={activity.id}
                                            className="hover:bg-white/[0.02] transition-colors group"
                                        >
                                            {/* EVENT DETAILS */}
                                            <td className="px-8 py-5">
                                                <div className="font-black text-white uppercase tracking-tight group-hover:text-cyan-400 transition-colors">
                                                    {activity.title}
                                                </div>
                                                <div className="text-[10px] text-gray-500 mt-1 uppercase tracking-widest">
                                                    {activity.category?.name ||
                                                        "General"}
                                                </div>
                                            </td>

                                            {/* ACCESS CONTROL (Requires Approval) */}
                                            <td className="px-8 py-5">
                                                <div className="flex flex-col gap-2">
                                                    {activity.requires_approval ? (
                                                        <span className="inline-flex items-center gap-1.5 text-[9px] font-black uppercase text-amber-500">
                                                            <div className="w-1 h-1 bg-amber-500 rounded-full"></div>
                                                            Approval Required
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center gap-1.5 text-[9px] font-black uppercase text-emerald-500">
                                                            <div className="w-1 h-1 bg-emerald-500 rounded-full"></div>
                                                            Auto-Join
                                                        </span>
                                                    )}

                                                    {/* Alert for Pending Requests */}
                                                    {pendingCount > 0 && (
                                                        <div className="text-[8px] bg-amber-500 text-black px-2 py-0.5 rounded-full font-black uppercase w-fit animate-pulse">
                                                            {pendingCount}{" "}
                                                            Pending Request
                                                            {pendingCount > 1
                                                                ? "s"
                                                                : ""}
                                                        </div>
                                                    )}
                                                </div>
                                            </td>

                                            {/* CAPACITY */}
                                            <td className="px-8 py-5 min-w-[180px]">
                                                <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-gray-500 mb-2">
                                                    <span>
                                                        {approvedCount} /{" "}
                                                        {max || "∞"} Joined
                                                    </span>
                                                </div>
                                                <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-cyan-500 transition-all duration-700"
                                                        style={{
                                                            width: `${percentage}%`,
                                                        }}
                                                    />
                                                </div>
                                            </td>

                                            {/* ACTIONS */}
                                            <td className="px-8 py-5 text-right">
                                                <div className="flex justify-end items-center gap-3">
                                                    <Link
                                                        href={route(
                                                            "admin.activities.show",
                                                            activity.id,
                                                        )}
                                                        className="inline-block text-[10px] font-black uppercase tracking-widest bg-white text-black px-5 py-2.5 rounded-xl hover:bg-cyan-400 transition-all active:scale-95"
                                                    >
                                                        Manage
                                                    </Link>

                                                    <button
                                                        onClick={() => handleDelete(activity.id)}
                                                        className="p-2.5 text-gray-600 hover:text-rose-500 hover:bg-rose-500/10 rounded-xl transition-all"
                                                        title="Delete Activity"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
}

function StatCard({ label, val, color, icon }) {
    return (
        <div className="bg-[#161E2E] p-6 rounded-2xl border border-gray-800 shadow-xl">
            <div className="flex justify-between items-start">
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">
                    {label}
                </p>
                <div className={`${color} opacity-40`}>{icon}</div>
            </div>
            <p className={`text-5xl font-black mt-3 tracking-tighter ${color}`}>
                {val}
            </p>
        </div>
    );
}
