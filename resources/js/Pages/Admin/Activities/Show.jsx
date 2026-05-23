import React, { useState } from "react";
import { Head, Link, router } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import {
    ArrowLeft,
    MapPin,
    Calendar,
    Search,
    Check,
    X,
    Clock,
    UserCheck,
    Users,
    Hash,
    GraduationCap,
} from "lucide-react";

export default function Show({ activity, participants, pendingRequests = [] }) {
    const [activeTab, setActiveTab] = useState(
        pendingRequests.length > 0 ? "requests" : "participants",
    );
    const [search, setSearch] = useState("");

    const handleStatus = (registrationId, status) => {
        const action = status === "approved" ? "approve" : "reject";
        if (confirm(`Are you sure you want to ${action} this student?`)) {
            router.patch(
                route("admin.registrations.status", registrationId),
                { status },
                {
                    preserveScroll: true,
                },
            );
        }
    };

    const filteredParticipants = participants.filter(
        (p) =>
            p.name.toLowerCase().includes(search.toLowerCase()) ||
            p.email.toLowerCase().includes(search.toLowerCase()) ||
            p.roll_no?.toLowerCase().includes(search.toLowerCase()),
    );

    const isFull =
        activity.max_participants &&
        participants.length >= activity.max_participants;
    const percentage = activity.max_participants
        ? Math.min((participants.length / activity.max_participants) * 100, 100)
        : 0;

    return (
        <div className="min-h-screen bg-[#0B1120] text-gray-100 font-sans">
            <Head title={`Manage: ${activity.title}`} />
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 py-12">
                <Link
                    href={route("admin.dashboard")}
                    className="inline-flex items-center gap-2 text-gray-500 hover:text-cyan-400 mb-8 transition-colors text-[10px] font-black uppercase tracking-[0.2em]"
                >
                    <ArrowLeft size={14} /> Back to Dashboard
                </Link>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* --- SIDEBAR --- */}
                    <div className="space-y-6">
                        <div className="bg-[#161E2E] p-8 rounded-3xl border border-gray-800 shadow-xl relative overflow-hidden">
                            <div
                                className={`absolute top-0 right-0 px-4 py-1 text-[10px] font-black uppercase tracking-widest ${isFull ? "bg-rose-500 text-white" : "bg-cyan-500 text-black"}`}
                            >
                                {isFull ? "Full" : "Recruiting"}
                            </div>
                            <h1 className="text-3xl font-black text-white leading-tight mb-4 uppercase tracking-tighter">
                                {activity.title}
                            </h1>
                            <p className="text-gray-400 text-sm leading-relaxed mb-6">
                                {activity.description}
                            </p>
                            <div className="space-y-4 pt-6 border-t border-gray-800 text-[10px] font-black uppercase tracking-widest text-gray-400">
                                <div className="flex items-center gap-3">
                                    <MapPin
                                        size={16}
                                        className="text-cyan-500"
                                    />{" "}
                                    {activity.location || "TBD"}
                                </div>
                                <div className="flex items-center gap-3">
                                    <Calendar
                                        size={16}
                                        className="text-cyan-500"
                                    />{" "}
                                    {activity.start_time || "TBD"}
                                </div>
                            </div>
                        </div>

                        <div
                            className={`${isFull ? "bg-rose-600" : "bg-cyan-600"} p-8 rounded-3xl shadow-lg`}
                        >
                            <p className="text-white/70 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
                                Live Roster
                            </p>
                            <div className="flex items-end gap-2 mb-4">
                                <p className="text-6xl font-black text-white leading-none tracking-tighter">
                                    {participants.length}
                                </p>
                                <p className="text-white/60 font-black text-sm uppercase mb-1">
                                    / {activity.max_participants || "∞"}
                                </p>
                            </div>
                            <div className="w-full h-1.5 bg-black/20 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-white transition-all duration-500"
                                    style={{ width: `${percentage}%` }}
                                ></div>
                            </div>
                        </div>
                    </div>

                    {/* --- MAIN TABLES --- */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="flex gap-10 border-b border-gray-800 px-6">
                            <button
                                onClick={() => setActiveTab("participants")}
                                className={`pb-4 text-[10px] font-black uppercase tracking-[0.2em] transition-all relative ${activeTab === "participants" ? "text-cyan-400" : "text-gray-500"}`}
                            >
                                Joined Students ({participants.length})
                                {activeTab === "participants" && (
                                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-cyan-400"></div>
                                )}
                            </button>
                            <button
                                onClick={() => setActiveTab("requests")}
                                className={`pb-4 text-[10px] font-black uppercase tracking-[0.2em] transition-all relative flex items-center gap-2 ${activeTab === "requests" ? "text-amber-400" : "text-gray-500"}`}
                            >
                                Pending ({pendingRequests.length})
                                {activeTab === "requests" && (
                                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-amber-400"></div>
                                )}
                            </button>
                        </div>

                        <div className="bg-[#161E2E] rounded-3xl border border-gray-800 shadow-2xl overflow-x-auto">
                            <div className="p-6 border-b border-gray-800 flex justify-between items-center min-w-[800px]">
                                <h2 className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                                    Student Database
                                </h2>
                                <div className="relative">
                                    <Search
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600"
                                        size={14}
                                    />
                                    <input
                                        type="text"
                                        placeholder="Search by Name, Email, or Roll No..."
                                        value={search}
                                        onChange={(e) =>
                                            setSearch(e.target.value)
                                        }
                                        className="bg-[#0B1120] border-gray-800 rounded-xl pl-9 pr-4 py-2 text-xs w-64 focus:border-cyan-500 focus:ring-0 text-white"
                                    />
                                </div>
                            </div>

                            <table className="w-full text-left min-w-[800px]">
                                <thead className="bg-gray-900/50 text-[9px] uppercase font-black text-gray-600 tracking-widest">
                                    <tr>
                                        <th className="px-6 py-5">
                                            Student / Roll
                                        </th>
                                        <th className="px-6 py-5">
                                            Major / Year
                                        </th>
                                        <th className="px-6 py-5">Email</th>
                                        <th className="px-6 py-5 text-right">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-800/50">
                                    {activeTab === "participants" ? (
                                        filteredParticipants.length === 0 ? (
                                            <tr>
                                                <td
                                                    colSpan="4"
                                                    className="px-8 py-16 text-center text-gray-600 uppercase text-xs font-black"
                                                >
                                                    No active participants
                                                </td>
                                            </tr>
                                        ) : (
                                            filteredParticipants.map(
                                                (student) => (
                                                    <tr
                                                        key={student.id}
                                                        className="hover:bg-cyan-500/[0.03] transition-colors"
                                                    >
                                                        <td className="px-6 py-5">
                                                            <div className="font-bold text-gray-100 uppercase tracking-tight">
                                                                {student.name}
                                                            </div>
                                                            <div className="flex items-center gap-1 text-[9px] text-cyan-500 font-black mt-0.5">
                                                                <Hash
                                                                    size={10}
                                                                />{" "}
                                                                {student.roll_no ||
                                                                    "N/A"}
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-5">
                                                            <div className="text-[10px] font-bold text-gray-300">
                                                                {student.major
                                                                    ?.name ||
                                                                    "General"}
                                                            </div>
                                                            <div className="text-[9px] text-gray-600 font-black uppercase">
                                                                Year{" "}
                                                                {student.year ||
                                                                    "—"}
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-5 text-xs text-gray-500 font-medium">
                                                            {student.email}
                                                        </td>
                                                        <td className="px-6 py-5 text-right">
                                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-[9px] font-black uppercase tracking-widest border border-emerald-500/20">
                                                                <UserCheck
                                                                    size={10}
                                                                />{" "}
                                                                Joined
                                                            </span>
                                                        </td>
                                                    </tr>
                                                ),
                                            )
                                        )
                                    ) : pendingRequests.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan="4"
                                                className="px-8 py-20 text-center text-gray-600 uppercase text-xs font-black"
                                            >
                                                Queue Empty
                                            </td>
                                        </tr>
                                    ) : (
                                        pendingRequests.map((req) => (
                                            <tr
                                                key={req.id}
                                                className="hover:bg-amber-500/[0.03] transition-colors"
                                            >
                                                {/* IDENTITY COLUMN */}
                                                <td className="px-6 py-5">
                                                    <div className="font-bold text-gray-100 uppercase tracking-tight">
                                                        {req.student_name}
                                                    </div>
                                                    <div className="flex items-center gap-1 text-[9px] text-amber-500 font-black mt-0.5">
                                                        <Hash size={10} />{" "}
                                                        {req.roll_no || "N/A"}
                                                    </div>
                                                </td>

                                                {/* ACADEMIC COLUMN */}
                                                <td className="px-6 py-5">
                                                    <div className="text-[10px] font-bold text-gray-300">
                                                        {req.student_major ||
                                                            "General"}
                                                    </div>
                                                    <div className="text-[9px] text-gray-600 font-black uppercase">
                                                        Year{" "}
                                                        {req.student_year ||
                                                            "—"}
                                                    </div>
                                                </td>

                                                {/* CONTACT COLUMN */}
                                                <td className="px-6 py-5 text-xs text-gray-400 font-medium">
                                                    {req.student_email}
                                                </td>

                                                {/* ACTIONS COLUMN */}
                                                <td className="px-6 py-5 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <button
                                                            onClick={() =>
                                                                handleStatus(
                                                                    req.id,
                                                                    "rejected",
                                                                )
                                                            }
                                                            className="p-2 bg-rose-500/10 text-rose-500 rounded-lg hover:bg-rose-500 hover:text-white transition-all"
                                                        >
                                                            <X size={14} />
                                                        </button>
                                                        <button
                                                            onClick={() =>
                                                                handleStatus(
                                                                    req.id,
                                                                    "approved",
                                                                )
                                                            }
                                                            className="p-2 bg-emerald-500/10 text-emerald-500 rounded-lg hover:bg-emerald-500 hover:text-white transition-all"
                                                        >
                                                            <Check size={14} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
