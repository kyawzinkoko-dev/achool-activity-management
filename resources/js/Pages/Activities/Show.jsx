import React from "react";
import { Head, Link, router, usePage } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import {
    Clock,
    CheckCircle,
    XCircle,
    MapPin,
    Users,
    ChevronLeft,
    AlertCircle,
} from "lucide-react";

export default function Show({ activity, isJoined, registrationStatus }) {
    const { auth, flash } = usePage().props;
    console.log(activity)
    // Capacity Calculations
    const approvedCount = activity.approved_participants_count || 0;
    const maxParticipants = activity.max_participants;
    const isFull = maxParticipants > 0 && approvedCount >= maxParticipants;
    const capacityPercentage = maxParticipants
        ? Math.min((approvedCount / maxParticipants) * 100, 100)
        : 0;

    const handleJoin = () => {
        if (!auth.user) {
            router.get(route("login"));
            return;
        }

        const confirmMsg = activity.requires_approval
            ? "Submit a request to join this activity?"
            : "Would you like to register for this activity now?";

        if (confirm(confirmMsg)) {
            router.post(
                route("student.join", activity.id),
                {},
                { preserveScroll: true },
            );
        }
    };

    const renderActionButton = () => {
        // 1. Guest View
        if (!auth.user) {
            return (
                <Link
                    href={route("login")}
                    className="w-full block text-center bg-cyan-600 hover:bg-cyan-500 text-white py-4 rounded-xl font-black uppercase text-[10px] tracking-widest transition-all shadow-lg shadow-cyan-900/40"
                >
                    Login to Register
                </Link>
            );
        }

        // 2. Already Registered View (Handles Pending, Approved, Rejected)
        if (isJoined) {
            const statusConfig = {
                approved: {
                    bg: "bg-emerald-500/10",
                    text: "text-emerald-400",
                    border: "border-emerald-500/20",
                    icon: <CheckCircle size={14} />,
                    label: "Confirmed Enrollment",
                },
                pending: {
                    bg: "bg-amber-500/10",
                    text: "text-amber-400",
                    border: "border-amber-500/20",
                    icon: <Clock size={14} className="animate-pulse" />,
                    label: "Awaiting Approval",
                },
                rejected: {
                    bg: "bg-rose-500/10",
                    text: "text-rose-400",
                    border: "border-rose-500/20",
                    icon: <XCircle size={14} />,
                    label: "Registration Declined",
                },
            };

            const config =
                statusConfig[registrationStatus] || statusConfig.pending;

            return (
                <div
                    className={`flex items-center justify-center gap-2 w-full py-4 rounded-xl font-black uppercase text-[10px] tracking-widest border ${config.bg} ${config.text} ${config.border}`}
                >
                    {config.icon} {config.label}
                </div>
            );
        }

        // 3. Activity Full View
        if (isFull) {
            return (
                <div className="w-full py-4 bg-gray-800/50 text-gray-500 rounded-xl font-black text-center uppercase text-[10px] tracking-widest border border-gray-700 cursor-not-allowed flex items-center justify-center gap-2">
                    <AlertCircle size={14} /> Activity is Full
                </div>
            );
        }

        // 4. Default Action (Join / Request)
        return (
            <button
                onClick={handleJoin}
                disabled={auth.user?.role !== "student"}
                className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-black py-4 rounded-xl transition shadow-lg shadow-cyan-900/40 disabled:opacity-50 uppercase text-[10px] tracking-widest active:scale-95"
            >
                {activity.requires_approval
                    ? "Request To join"
                    : "Instant Register"}
            </button>
        );
    };

    return (
        <div className="min-h-screen bg-[#0B1120] text-gray-100 font-sans selection:bg-cyan-500/30">
            <Head title={activity.title} />
            <Navbar />

            <main className="max-w-6xl mx-auto px-4 py-12">
                {/* Back Link */}
                <Link
                    href={route("home")}
                    className="inline-flex items-center gap-2 text-[10px] font-black uppercase text-gray-500 hover:text-cyan-400 mb-10 transition-colors tracking-[0.2em]"
                >
                    <ChevronLeft size={14} /> Back to Events
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* LEFT COLUMN: CONTENT */}
                    <div className="lg:col-span-2 space-y-8">
                        <header className="space-y-4">
                            <div className="flex items-center gap-3">
                                <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 text-[10px] font-black uppercase tracking-widest rounded border border-cyan-500/20">
                                    {activity.category?.name || "General"}
                                </span>
                                {activity.requires_approval && (
                                    <span className="px-3 py-1 bg-amber-500/10 text-amber-500 text-[10px] font-black uppercase tracking-widest rounded border border-amber-500/20">
                                        Approval Needed
                                    </span>
                                )}
                            </div>
                            <h1 className="text-5xl font-black text-white leading-none uppercase tracking-tighter">
                                {activity.title}
                            </h1>
                        </header>

                        <div className="prose prose-invert max-w-none">
                            <p className="text-gray-400 leading-relaxed text-xl font-medium">
                                {activity.description}
                            </p>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: SIDEBAR */}
                    <div className="space-y-6">
                        <div className="bg-[#161E2E] rounded-[2rem] border border-gray-800 p-8 shadow-2xl sticky top-24">
                            <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-8 border-b border-gray-800/50 pb-4">
                                Event Details
                            </h3>

                            <div className="space-y-6 mb-10">
                                <DetailItem
                                    icon={
                                        <Clock
                                            className="text-cyan-500"
                                            size={18}
                                        />
                                    }
                                    label="Schedule"
                                    value={
                                        activity.start_time
                                            ? new Date(
                                                  activity.start_time,
                                              ).toLocaleString([], {
                                                  dateStyle: "long",
                                                  timeStyle: "short",
                                              })
                                            : "TBA"
                                    }
                                />
                                <DetailItem
                                    icon={
                                        <MapPin
                                            className="text-cyan-500"
                                            size={18}
                                        />
                                    }
                                    label="Location"
                                    value={
                                        activity.location || "Main Campus / TBA"
                                    }
                                />
                                {/* <DetailItem
                                    icon={
                                        <Users
                                            className="text-cyan-500"
                                            size={18}
                                        />
                                    }
                                    label="Eligibility"
                                    value={`${activity.major?.name || "All Majors"} (Year ${activity.target_year || "Any"})`}
                                /> */}
                            </div>

                            {/* CAPACITY TRACKER */}
                            <div className="space-y-3 mb-8">
                                <div className="flex justify-between items-end">
                                    <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">
                                        Enrollment status
                                    </span>
                                    <span
                                        className={`text-[11px] font-black ${isFull ? "text-rose-500" : "text-gray-300"}`}
                                    >
                                        {approvedCount} /{" "}
                                        {maxParticipants || "∞"}
                                    </span>
                                </div>
                                <div className="w-full h-2 bg-gray-900 rounded-full overflow-hidden border border-gray-800">
                                    <div
                                        className={`h-full transition-all duration-1000 ease-out ${isFull ? "bg-rose-500" : "bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]"}`}
                                        style={{
                                            width: `${capacityPercentage}%`,
                                        }}
                                    />
                                </div>
                                {isFull && (
                                    <p className="text-[9px] text-rose-500 font-bold uppercase tracking-tight text-center">
                                        Maximum capacity reached
                                    </p>
                                )}
                            </div>

                            {renderActionButton()}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

// Internal Helper Component for Sidebar Items
function DetailItem({ icon, label, value }) {
    return (
        <div className="flex gap-4">
            <div className="mt-1">{icon}</div>
            <div>
                <p className="text-[8px] text-gray-500 font-black uppercase tracking-widest leading-none mb-1">
                    {label}
                </p>
                <p className="text-sm text-gray-200 font-bold leading-tight">
                    {value}
                </p>
            </div>
        </div>
    );
}
