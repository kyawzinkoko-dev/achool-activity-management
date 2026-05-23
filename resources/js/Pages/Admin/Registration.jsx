import React from "react";
import { Head, router } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";

export default function Registrations({ registrations }) {
    const handleStatus = (id, status) => {
        router.patch(route("admin.registrations.status", id), { status });
    };

    return (
        <div className="min-h-screen bg-[#0B1120] text-gray-100">
            <Head title="Approval Queue" />
            <Navbar />

            <main className="max-w-5xl mx-auto px-4 py-12">
                <h1 className="text-2xl font-black mb-8">
                    Pending Student Invitations
                </h1>

                <div className="space-y-4">
                    {registrations.length === 0 && (
                        <p className="text-gray-500 italic">
                            No pending requests at this time.
                        </p>
                    )}

                    {registrations.map((reg) => (
                        <div
                            key={reg.id}
                            className="bg-[#161E2E] p-6 rounded-2xl border border-gray-800 flex items-center justify-between"
                        >
                            <div>
                                <h3 className="font-bold text-gray-200">
                                    {reg.student_name}
                                </h3>
                                <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">
                                    Requesting Access to:{" "}
                                    <span className="text-cyan-400">
                                        {reg.activity_title}
                                    </span>
                                </p>
                            </div>
                            <div className="flex gap-3">
                                <button
                                    onClick={() =>
                                        handleStatus(reg.id, "rejected")
                                    }
                                    className="px-6 py-2 bg-rose-500/10 text-rose-500 border border-rose-500/20 rounded-lg text-xs font-bold hover:bg-rose-500 hover:text-white transition"
                                >
                                    Reject
                                </button>
                                <button
                                    onClick={() =>
                                        handleStatus(reg.id, "approved")
                                    }
                                    className="px-6 py-2 bg-emerald-500 text-white rounded-lg text-xs font-bold hover:bg-emerald-400 transition shadow-lg shadow-emerald-900/20"
                                >
                                    Approve
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
