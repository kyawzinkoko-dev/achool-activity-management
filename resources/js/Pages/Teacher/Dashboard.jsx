import React from "react";
import { Head, Link } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import { Users, Filter, Search, FileText, ChevronRight } from "lucide-react";

export default function Dashboard({ activities, stats }) {
    return (
        <div className="min-h-screen bg-[#0B1120] text-gray-100 font-sans">
            <Head title="Teacher Overview | Insights" />
            <Navbar />

            <main className="max-w-7xl mx-auto px-6 py-12">
                {/* --- HEADER --- */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
                    <div>
                        <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic">
                            Activity{" "}
                            <span className="text-cyan-500">Monitor</span>
                        </h1>
                        <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] mt-1">
                            Academic Engagement & Participation Analytics
                        </p>
                    </div>
                    <div className="flex gap-4">
                        <div className="bg-[#161E2E] px-6 py-3 rounded-2xl border border-gray-800 flex items-center gap-3">
                            <Users className="text-cyan-500" size={18} />
                            <span className="text-xl font-black text-white">
                                {stats.total_students}
                            </span>
                            <span className="text-[9px] text-gray-500 uppercase font-black">
                                Students
                            </span>
                        </div>
                    </div>
                </div>

                {/* --- ACTIVITY GRID --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {activities.map((activity) => (
                        <div
                            key={activity.id}
                            className="bg-[#161E2E] border border-gray-800 rounded-[2rem] p-8 hover:border-cyan-500/30 transition-all group"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <span className="text-[9px] bg-gray-900 text-gray-400 px-3 py-1 rounded-full font-black uppercase tracking-widest border border-gray-800">
                                    {activity.category?.name}
                                </span>
                                <div className="text-cyan-500 group-hover:scale-110 transition-transform">
                                    <Users size={20} />
                                </div>
                            </div>

                            <h3 className="text-xl font-black text-white uppercase tracking-tight mb-2">
                                {activity.title}
                            </h3>

                            <div className="flex items-center gap-2 mb-8 text-[11px] font-bold text-gray-500 uppercase tracking-tighter">
                                <span className="text-cyan-400">
                                    {activity.approved_count}
                                </span>
                                Approved Participants
                            </div>

                            <Link
                                href={route(
                                    "teacher.activities.show",
                                    activity.id,
                                )}
                                className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                            >
                                <FileText size={14} /> View Roster
                            </Link>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
