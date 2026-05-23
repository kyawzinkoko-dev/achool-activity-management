import React, { useState, useMemo } from "react";
import { Head, router, Link } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import {
    Search,
    Download,
    ArrowLeft,
    GraduationCap,
    Calendar,
    X,
} from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function ActivityView({
    activity,
    participants,
    majors,
    filters,
}) {
    const [searchTerm, setSearchTerm] = useState("");

    const handleFilterChange = (key, value) => {
        router.get(
            route("teacher.activities.show", activity.id),
            { ...filters, [key]: value },
            { preserveState: true, replace: true, preserveScroll: true },
        );
    };

    const clearFilters = () => {
        router.get(route("teacher.activities.show", activity.id));
    };

    const filteredParticipants = useMemo(() => {
        return participants.filter(
            (p) =>
                p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                p.email.toLowerCase().includes(searchTerm.toLowerCase()),
        );
    }, [searchTerm, participants]);

    // ---------- PDF EXPORT ----------
    const exportPDF = () => {
        const doc = new jsPDF();

        doc.setFontSize(16);
        doc.text(activity.title + " Participants", 14, 20);

        const tableData = filteredParticipants.map((p) => [
            p.name,
            p.email,
            p.major?.name || "General",
            "Year " + (p.target_year || "N/A"),
            p.pivot.status,
        ]);

        autoTable(doc, {
            startY: 30,
            head: [["Name", "Email", "Major", "Year", "Status"]],
            body: tableData,
        });

        doc.save("participants.pdf");
    };

    return (
        <div className="min-h-screen bg-[#0B1120] text-gray-100">
            <Head title={`Roster | ${activity.title}`} />

            <Navbar />

            <main className="max-w-7xl mx-auto px-4 py-10">
                {/* BACK BUTTON */}

                <Link
                    href={route("teacher.dashboard")}
                    className="inline-flex items-center gap-2 text-xs text-gray-400 hover:text-cyan-400 mb-6"
                >
                    <ArrowLeft size={16} /> Back
                </Link>

                {/* HEADER */}

                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-10">
                    <div>
                        <p className="text-cyan-400 text-xs uppercase mb-1">
                            {activity.category?.name}
                        </p>

                        <h1 className="text-3xl font-bold">{activity.title}</h1>

                        <p className="text-gray-400 text-sm">
                            {filteredParticipants.length} participants
                        </p>
                    </div>

                    <button
                        onClick={exportPDF}
                        className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded-lg text-sm"
                    >
                        <Download size={16} />
                        Export PDF
                    </button>
                </div>

                {/* FILTERS */}

                <div className="grid md:grid-cols-4 gap-4 mb-8">
                    {/* SEARCH */}

                    <div className="md:col-span-2 relative">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                        />

                        <input
                            type="text"
                            placeholder="Search student..."
                            className="w-full bg-[#161E2E] border border-gray-700 rounded-lg py-2 pl-10 pr-3 text-sm outline-none focus:border-cyan-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    {/* MAJOR */}

                    <div className="relative">
                        <GraduationCap
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                        />

                        <select
                            className="w-full bg-[#161E2E] border border-gray-700 rounded-lg py-2 pl-10 pr-3 text-sm outline-none"
                            value={filters.major_id || ""}
                            onChange={(e) =>
                                handleFilterChange("major_id", e.target.value)
                            }
                        >
                            <option value="">All Majors</option>

                            {majors.map((m) => (
                                <option key={m.id} value={m.id}>
                                    {m.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* YEAR */}

                    <div className="relative">
                        <Calendar
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                        />

                        <select
                            className="w-full bg-[#161E2E] border border-gray-700 rounded-lg py-2 pl-10 pr-3 text-sm outline-none"
                            value={filters.year || ""}
                            onChange={(e) =>
                                handleFilterChange("year", e.target.value)
                            }
                        >
                            <option value="">All Years</option>
                            <option value="1">Year 1</option>
                            <option value="2">Year 2</option>
                            <option value="3">Year 3</option>
                            <option value="4">Year 4</option>
                        </select>
                    </div>
                </div>

                {/* ACTIVE FILTER */}

                {(filters.major_id || filters.year) && (
                    <button
                        onClick={clearFilters}
                        className="flex items-center gap-2 text-rose-400 text-sm mb-4"
                    >
                        <X size={14} />
                        Clear Filters
                    </button>
                )}

                {/* TABLE */}

                <div className="bg-[#111827] border border-gray-800 rounded-xl overflow-x-auto">
                    <table className="w-full text-sm min-w-[650px]">
                        <thead className="bg-gray-900 text-gray-400">
                            <tr>
                                <th className="px-6 py-4 text-left">Name</th>
                                <th className="px-6 py-4 text-left">Email</th>
                                <th className="px-6 py-4 text-left">Major</th>
                                <th className="px-6 py-4 text-left">Year</th>
                                <th className="px-6 py-4 text-right">Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredParticipants.length > 0 ? (
                                filteredParticipants.map((user) => (
                                    <tr
                                        key={user.id}
                                        className="border-t border-gray-800 hover:bg-gray-900"
                                    >
                                        <td className="px-6 py-4">
                                            {user.name}
                                        </td>

                                        <td className="px-6 py-4 text-gray-400">
                                            {user.email}
                                        </td>

                                        <td className="px-6 py-4">
                                            {user.major?.name || "General"}
                                        </td>

                                        <td className="px-6 py-4">
                                            Year {user.target_year || "N/A"}
                                        </td>

                                        <td className="px-6 py-4 text-right">
                                            <StatusBadge
                                                status={user.pivot.status}
                                            />
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan="5"
                                        className="text-center py-10 text-gray-500"
                                    >
                                        No results found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
}

function StatusBadge({ status }) {
    const colors = {
        approved: "text-green-400",
        pending: "text-yellow-400",
        rejected: "text-red-400",
    };

    return (
        <span className={`${colors[status]} font-semibold capitalize`}>
            {status}
        </span>
    );
}
