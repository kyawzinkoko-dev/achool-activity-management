import React from "react";
import { Head } from "@inertiajs/react";
import Navbar from "@/Components/Navbar"; // Using your custom Navbar
import { Clock, CheckCircle, XCircle, Layout, Calendar } from "lucide-react";

export default function Dashboard({
    joinedActivities,
    pendingRequests,
    rejectedRequests,
}) {
    return (
        <div className="min-h-screen bg-[#0B1120] text-gray-100 font-sans">
            <Head title="My Activity Hub" />
            <Navbar />

            <main className="max-w-7xl mx-auto px-6 py-12 space-y-12">
                {/* --- HEADER --- */}
                <header>
                    <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic">
                        My <span className="text-cyan-400">Hub</span>
                    </h1>
                    <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.3em] mt-2">
                        Track your event registrations and schedules
                    </p>
                </header>

                {/* --- STATS SUMMARY --- */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatBox
                        label="Confirmed"
                        count={joinedActivities.length}
                        color="text-emerald-500"
                        icon={<CheckCircle size={16} />}
                    />
                    <StatBox
                        label="Pending"
                        count={pendingRequests.length}
                        color="text-amber-500"
                        icon={<Clock size={16} />}
                    />
                    <StatBox
                        label="Declined"
                        count={rejectedRequests.length}
                        color="text-rose-500"
                        icon={<XCircle size={16} />}
                    />
                </div>

                {/* --- SECTION: JOINED / APPROVED --- */}
                <section>
                    <div className="flex items-center gap-3 mb-6 border-b border-gray-800 pb-4">
                        <CheckCircle className="text-emerald-500" size={20} />
                        <h2 className="text-sm font-black uppercase tracking-widest text-white">
                            Confirmed Schedule
                        </h2>
                    </div>
                    {joinedActivities.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {joinedActivities.map((activity) => (
                                <ActivityCard
                                    key={activity.id}
                                    activity={activity}
                                    status="approved"
                                />
                            ))}
                        </div>
                    ) : (
                        <EmptyState message="No confirmed activities yet." />
                    )}
                </section>

                {/* --- SECTION: PENDING --- */}
                {pendingRequests.length > 0 && (
                    <section>
                        <div className="flex items-center gap-3 mb-6 border-b border-gray-800 pb-4">
                            <Clock className="text-amber-500" size={20} />
                            <h2 className="text-sm font-black uppercase tracking-widest text-white">
                                Awaiting Approval
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {pendingRequests.map((activity) => (
                                <ActivityCard
                                    key={activity.id}
                                    activity={activity}
                                    status="pending"
                                />
                            ))}
                        </div>
                    </section>
                )}

                {/* --- SECTION: REJECTED --- */}
                {rejectedRequests.length > 0 && (
                    <section>
                        <div className="flex items-center gap-3 mb-6 border-b border-gray-800 pb-4">
                            <XCircle className="text-rose-500" size={20} />
                            <h2 className="text-sm font-black uppercase tracking-widest text-white">
                                History (Declined)
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 opacity-60">
                            {rejectedRequests.map((activity) => (
                                <div
                                    key={activity.id}
                                    className="bg-gray-900/50 border border-rose-500/20 p-4 rounded-2xl"
                                >
                                    <h3 className="text-gray-400 font-bold uppercase text-[10px] line-through italic">
                                        {activity.title}
                                    </h3>
                                    <p className="text-rose-500 text-[8px] font-black uppercase mt-1">
                                        Rejected
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </main>
        </div>
    );
}

/* --- SUB-COMPONENTS FOR CLEANER CODE --- */

function StatBox({ label, count, color, icon }) {
    return (
        <div className="bg-[#161E2E] border border-gray-800/50 p-6 rounded-3xl shadow-xl">
            <div className="flex justify-between items-center mb-2">
                <span className="text-gray-500 text-[10px] font-black uppercase tracking-widest">
                    {label}
                </span>
                <div className={color}>{icon}</div>
            </div>
            <div className={`text-4xl font-black ${color}`}>{count}</div>
        </div>
    );
}

function ActivityCard({ activity, status }) {
    const isApproved = status === "approved";

    return (
        <div
            className={`bg-[#161E2E] border ${isApproved ? "border-emerald-500/20" : "border-amber-500/20"} p-6 rounded-[2rem] relative overflow-hidden group transition-all hover:bg-[#1c263a]`}
        >
            <div className="flex justify-between items-start mb-4">
                <span className="text-[9px] bg-gray-900 text-gray-500 px-2 py-1 rounded font-black uppercase tracking-widest">
                    {activity.category?.name || "General"}
                </span>
                <div
                    className={
                        isApproved
                            ? "text-emerald-500"
                            : "text-amber-500 animate-pulse"
                    }
                >
                    {isApproved ? (
                        <CheckCircle size={16} />
                    ) : (
                        <Clock size={16} />
                    )}
                </div>
            </div>

            <h3 className="text-lg font-black text-white uppercase tracking-tight mb-4">
                {activity.title}
            </h3>

            <div className="flex items-center gap-2 text-gray-500 text-[10px] font-bold uppercase">
                <Calendar size={12} className="text-cyan-500" />
                {activity.start_time
                    ? new Date(activity.start_time).toLocaleDateString()
                    : "TBA"}
            </div>

            {/* Status Indicator */}
            <div
                className={`mt-6 pt-4 border-t border-gray-800 text-[9px] font-black uppercase tracking-widest ${isApproved ? "text-emerald-400" : "text-amber-400"}`}
            >
                Status: {status}
            </div>
        </div>
    );
}

function EmptyState({ message }) {
    return (
        <div className="py-20 border-2 border-dashed border-gray-800 rounded-[3rem] text-center">
            <p className="text-gray-600 text-[10px] font-black uppercase tracking-widest">
                {message}
            </p>
        </div>
    );
}
