import React from "react";
import { Head, useForm, Link } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import {
    ArrowLeft,
    LayoutGrid,
    MapPin,
    Calendar,
    Users,
    ShieldCheck,
    FileText,
} from "lucide-react";

export default function Create({ categories }) {
    const { data, setData, post, processing, errors } = useForm({
        title: "",
        description: "",
        category_id: "",
        location: "",
        start_time: "",
        end_time: "",
        max_participants: "", 
        requires_approval: false, 
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("admin.activities.store"));
    };

    return (
        <div className="min-h-screen bg-[#0B1120] text-gray-100 font-sans">
            <Head title="Create New Activity" />
            <Navbar />

            <main className="max-w-3xl mx-auto px-4 py-12">
                {/* --- HEADER --- */}
                <div className="mb-10">
                    <Link
                        href={route("admin.dashboard")}
                        className="inline-flex items-center gap-2 text-gray-500 hover:text-cyan-400 transition-colors text-[10px] font-black uppercase tracking-[0.2em]"
                    >
                        <ArrowLeft size={14} /> Back to Command Center
                    </Link>
                    <h1 className="text-4xl font-black mt-4 text-white uppercase tracking-tight">
                        Launch <span className="text-cyan-500">Activity</span>
                    </h1>
                </div>

                <form onSubmit={submit} className="space-y-6">
                    <div className="bg-[#161E2E] p-8 rounded-3xl border border-gray-800 shadow-2xl space-y-6">
                        {/* TITLE */}
                        <div>
                            <label className="flex items-center gap-2 text-[10px] font-black text-gray-500 uppercase tracking-widest mb-3">
                                <FileText size={14} className="text-cyan-500" />{" "}
                                Activity Title
                            </label>
                            <input
                                type="text"
                                placeholder="e.g. Annual Science Fair 2026"
                                value={data.title}
                                onChange={(e) =>
                                    setData("title", e.target.value)
                                }
                                className="w-full bg-[#0B1120] border-gray-800 rounded-xl py-3 px-4 focus:border-cyan-500 focus:ring-0 text-white placeholder:text-gray-700 transition-all"
                            />
                            {errors.title && (
                                <p className="text-rose-500 text-[10px] font-bold mt-2 uppercase">
                                    {errors.title}
                                </p>
                            )}
                        </div>

                        {/* CATEGORY & CAPACITY */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="flex items-center gap-2 text-[10px] font-black text-gray-500 uppercase tracking-widest mb-3">
                                    <LayoutGrid
                                        size={14}
                                        className="text-cyan-500"
                                    />{" "}
                                    Category
                                </label>
                                <select
                                    value={data.category_id}
                                    onChange={(e) =>
                                        setData("category_id", e.target.value)
                                    }
                                    className="w-full bg-[#0B1120] border-gray-800 rounded-xl py-3 px-4 focus:border-cyan-500 text-sm text-gray-300"
                                >
                                    <option value="">Select Category</option>
                                    {categories.map((cat) => (
                                        <option key={cat.id} value={cat.id}>
                                            {cat.name}
                                        </option>
                                    ))}
                                </select>
                                {errors.category_id && (
                                    <p className="text-rose-500 text-[10px] font-bold mt-2 uppercase">
                                        {errors.category_id}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="flex items-center gap-2 text-[10px] font-black text-gray-500 uppercase tracking-widest mb-3">
                                    <Users
                                        size={14}
                                        className="text-cyan-500"
                                    />{" "}
                                    Max Participants
                                </label>
                                <input
                                    type="number"
                                    placeholder="Leave empty for unlimited"
                                    value={data.max_participants}
                                    onChange={(e) =>
                                        setData(
                                            "max_participants",
                                            e.target.value,
                                        )
                                    }
                                    className="w-full bg-[#0B1120] border-gray-800 rounded-xl py-3 px-4 focus:border-cyan-500 focus:ring-0 text-white placeholder:text-gray-700"
                                />
                            </div>
                        </div>

                        {/* DESCRIPTION */}
                        <div>
                            <label className="flex items-center gap-2 text-[10px] font-black text-gray-500 uppercase tracking-widest mb-3">
                                Full Description
                            </label>
                            <textarea
                                value={data.description}
                                onChange={(e) =>
                                    setData("description", e.target.value)
                                }
                                rows="4"
                                placeholder="Describe the activity objectives..."
                                className="w-full bg-[#0B1120] border-gray-800 rounded-xl py-3 px-4 focus:border-cyan-500 focus:ring-0 text-white placeholder:text-gray-700"
                            />
                            {errors.description && (
                                <p className="text-rose-500 text-[10px] font-bold mt-2 uppercase">
                                    {errors.description}
                                </p>
                            )}
                        </div>

                        {/* LOCATION & TIME */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="flex items-center gap-2 text-[10px] font-black text-gray-500 uppercase tracking-widest mb-3">
                                    <MapPin
                                        size={14}
                                        className="text-cyan-500"
                                    />{" "}
                                    Venue / Location
                                </label>
                                <input
                                    type="text"
                                    placeholder="Main Hall or Zoom Link"
                                    value={data.location}
                                    onChange={(e) =>
                                        setData("location", e.target.value)
                                    }
                                    className="w-full bg-[#0B1120] border-gray-800 rounded-xl py-3 px-4 focus:border-cyan-500 focus:ring-0 text-white placeholder:text-gray-700"
                                />
                            </div>
                            <div>
                                <label className="flex items-center gap-2 text-[10px] font-black text-gray-500 uppercase tracking-widest mb-3">
                                    <Calendar
                                        size={14}
                                        className="text-cyan-500"
                                    />{" "}
                                    Start Date & Time
                                </label>
                                <input
                                    type="datetime-local"
                                    value={data.start_time}
                                    onChange={(e) =>
                                        setData("start_time", e.target.value)
                                    }
                                    className="w-full bg-[#0B1120] border-gray-800 rounded-xl py-3 px-4 focus:border-cyan-500 focus:ring-0 text-gray-300"
                                />
                            </div>
                        </div>

                        {/* FLOW CONTROL TOGGLE */}
                        <div
                            className={`flex items-center justify-between p-5 rounded-2xl border transition-all cursor-pointer ${
                                data.requires_approval
                                    ? "bg-amber-500/10 border-amber-500/30"
                                    : "bg-gray-900/40 border-gray-800"
                            }`}
                            onClick={() =>
                                setData(
                                    "requires_approval",
                                    !data.requires_approval,
                                )
                            }
                        >
                            <div className="flex items-center gap-4">
                                <div
                                    className={`p-2 rounded-lg ${data.requires_approval ? "bg-amber-500 text-black" : "bg-gray-800 text-gray-500"}`}
                                >
                                    <ShieldCheck size={20} />
                                </div>
                                <div>
                                    <p
                                        className={`text-sm font-black uppercase tracking-tight ${data.requires_approval ? "text-amber-500" : "text-gray-400"}`}
                                    >
                                        Manual Approval Required
                                    </p>
                                    <p className="text-[10px] text-gray-600 font-bold uppercase mt-0.5">
                                        Admin must manually confirm each request
                                    </p>
                                </div>
                            </div>
                            <input
                                type="checkbox"
                                checked={data.requires_approval}
                                onChange={(e) =>
                                    setData(
                                        "requires_approval",
                                        e.target.checked,
                                    )
                                }
                                className="w-5 h-5 rounded border-gray-700 text-amber-500 focus:ring-0 bg-[#0B1120]"
                                onClick={(e) => e.stopPropagation()} // Prevent double trigger
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full bg-cyan-600 hover:bg-cyan-500 disabled:bg-gray-800 text-white py-5 rounded-3xl font-black uppercase tracking-[0.3em] transition-all shadow-xl shadow-cyan-900/20 active:scale-[0.98]"
                    >
                        {processing ? "Deploying..." : "Launch Activity"}
                    </button>
                </form>
            </main>
        </div>
    );
}
