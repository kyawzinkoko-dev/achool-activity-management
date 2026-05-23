import React from "react";
import { Head, useForm, router, Link } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import { ArrowLeft, UserPlus, Trash2, ShieldAlert } from "lucide-react";

export default function Index({ teachers, majors }) {
    const { data, setData, post, reset, errors, processing } = useForm({
        name: "",
        email: "",
        // Default password set here so it's sent automatically
        password: "password123",
        major_id: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("admin.teachers.store"), {
            onSuccess: () => reset("name", "email", "major_id"), // Reset everything except password
            preserveScroll: true,
        });
    };

    return (
        <div className="min-h-screen bg-[#0B1120] text-gray-100 font-sans">
            <Head title="Faculty Management" />
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 py-12">
                <Link
                    href={route("admin.dashboard")}
                    className="inline-flex items-center gap-2 text-gray-500 hover:text-cyan-400 mb-8 transition-colors text-[10px] font-black uppercase tracking-widest"
                >
                    <ArrowLeft size={14} /> Back to Dashboard
                </Link>

                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Left: Teacher List */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="flex justify-between items-center">
                            <h1 className="text-3xl font-black uppercase tracking-tight">
                                Active{" "}
                                <span className="text-cyan-500">Faculty</span>
                            </h1>
                            <span className="bg-gray-800 px-3 py-1 rounded-full text-[10px] font-black text-gray-400 uppercase tracking-widest border border-gray-700">
                                {teachers.length} Instructors
                            </span>
                        </div>

                        <div className="bg-[#161E2E] rounded-3xl border border-gray-800 overflow-hidden shadow-2xl">
                            <table className="w-full text-left">
                                <thead className="bg-gray-900/50 text-gray-500 text-[10px] uppercase font-black tracking-widest">
                                    <tr>
                                        <th className="px-6 py-5">
                                            Instructor
                                        </th>
                                        <th className="px-6 py-5">
                                            Department / Major
                                        </th>
                                        <th className="px-6 py-5 text-right">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-800/50">
                                    {teachers.map((t) => (
                                        <tr
                                            key={t.id}
                                            className="hover:bg-cyan-500/[0.02] transition-colors group"
                                        >
                                            <td className="px-6 py-4">
                                                <div className="font-bold text-gray-100 group-hover:text-cyan-400 transition-colors">
                                                    {t.name}
                                                </div>
                                                <div className="text-[10px] text-gray-500 font-medium">
                                                    {t.email}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="px-2 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded text-[10px] font-black uppercase tracking-tighter">
                                                    {t.major?.name || "General"}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button
                                                    onClick={() =>
                                                        confirm(
                                                            "Terminate this faculty member?",
                                                        ) &&
                                                        router.delete(
                                                            route(
                                                                "admin.teachers.destroy",
                                                                t.id,
                                                            ),
                                                        )
                                                    }
                                                    className="p-2 text-gray-600 hover:text-rose-500 transition-colors"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Right: Add Teacher Form */}
                    <div className="space-y-6">
                        <div className="bg-[#161E2E] p-8 rounded-3xl border border-gray-800 shadow-2xl sticky top-8">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="p-2 bg-cyan-500/20 rounded-lg text-cyan-400">
                                    <UserPlus size={20} />
                                </div>
                                <h2 className="text-xl font-black uppercase tracking-tight">
                                    Enroll Faculty
                                </h2>
                            </div>

                            <form onSubmit={submit} className="space-y-5">
                                <div>
                                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1 mb-2 block">
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Full Name"
                                        value={data.name}
                                        onChange={(e) =>
                                            setData("name", e.target.value)
                                        }
                                        className="w-full bg-[#0B1120] border-gray-800 rounded-xl py-3 px-4 text-sm focus:border-cyan-500 focus:ring-0 transition-all"
                                    />
                                    {errors.name && (
                                        <p className="text-rose-500 text-[10px] font-bold mt-1 uppercase">
                                            {errors.name}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1 mb-2 block">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        placeholder="Institutional Email"
                                        value={data.email}
                                        onChange={(e) =>
                                            setData("email", e.target.value)
                                        }
                                        className="w-full bg-[#0B1120] border-gray-800 rounded-xl py-3 px-4 text-sm focus:border-cyan-500 focus:ring-0 transition-all"
                                    />
                                    {errors.email && (
                                        <p className="text-rose-500 text-[10px] font-bold mt-1 uppercase">
                                            {errors.email}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1 mb-2 block">
                                        Department
                                    </label>
                                    <select
                                        value={data.major_id}
                                        onChange={(e) =>
                                            setData("major_id", e.target.value)
                                        }
                                        className="w-full bg-[#0B1120] border-gray-800 rounded-xl py-3 px-4 text-sm focus:border-cyan-500 focus:ring-0 transition-all text-gray-400"
                                    >
                                        <option value="">
                                            Assign to Major
                                        </option>
                                        {majors.map((m) => (
                                            <option key={m.id} value={m.id}>
                                                {m.name}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.major_id && (
                                        <p className="text-rose-500 text-[10px] font-bold mt-1 uppercase">
                                            {errors.major_id}
                                        </p>
                                    )}
                                </div>

                                {/* Security Note */}
                                <div className="flex gap-3 p-4 bg-cyan-500/5 border border-cyan-500/10 rounded-2xl">
                                    <ShieldAlert
                                        size={18}
                                        className="text-cyan-500 shrink-0"
                                    />
                                    <p className="text-[10px] leading-relaxed text-gray-400 font-medium">
                                        Default password is set to{" "}
                                        <span className="text-cyan-400 font-bold">
                                            password123
                                        </span>
                                        . Instructors should update this upon
                                        first login.
                                    </p>
                                </div>

                                <button
                                    disabled={processing}
                                    className="w-full bg-cyan-600 hover:bg-cyan-500 text-white py-4 rounded-xl font-black uppercase tracking-[0.2em] transition-all shadow-lg shadow-cyan-900/20 active:scale-95 disabled:opacity-50"
                                >
                                    {processing
                                        ? "Enrolling..."
                                        : "Enroll Instructor"}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
