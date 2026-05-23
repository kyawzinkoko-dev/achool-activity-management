import { useEffect } from "react";
import GuestLayout from "@/Layouts/GuestLayout";
import InputError from "@/Components/InputError";
import PrimaryButton from "@/Components/PrimaryButton";
import TextInput from "@/Components/TextInput";
import { Head, Link, useForm } from "@inertiajs/react";
import { User, Mail, Hash, BookOpen, GraduationCap } from "lucide-react";

export default function Register({ majors = [] }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        email: "",
        roll_no: "",
        major_id: "",
        year: "",
        password: "",
        password_confirmation: "",
    });

    // Cleanup passwords on unmount
    useEffect(() => {
        return () => reset("password", "password_confirmation");
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route("register"), {
            onFinish: () => reset("password", "password_confirmation"),
        });
    };

    return (
        <GuestLayout>
            <Head title="Student Registration" />

            <div className="mb-10">
                <h1 className="text-3xl font-black text-white uppercase tracking-tighter">
                    Enrollment
                </h1>
                <div className="h-1 w-12 bg-cyan-500 mt-2 rounded-full"></div>
                <p className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em] mt-3">
                    Initialise student credentials
                </p>
            </div>

            <form onSubmit={submit} className="space-y-6">
                {/* NAME & ROLL NO */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black uppercase text-gray-500 flex items-center gap-2 ml-1">
                            <User size={12} className="text-cyan-500" /> Full
                            Name
                        </label>
                        <TextInput
                            value={data.name}
                            className={`w-full bg-[#0B1120] border-gray-800 text-white focus:ring-cyan-500 ${errors.name ? "border-rose-500" : ""}`}
                            onChange={(e) => setData("name", e.target.value)}
                            required
                        />
                        <InputError message={errors.name} />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black uppercase text-gray-500 flex items-center gap-2 ml-1">
                            <Hash size={12} className="text-cyan-500" /> Roll No
                        </label>
                        <TextInput
                            value={data.roll_no}
                            className={`w-full bg-[#0B1120] border-gray-800 text-white focus:ring-cyan-500 uppercase ${errors.roll_no ? "border-rose-500" : ""}`}
                            placeholder="CS-101"
                            onChange={(e) => setData("roll_no", e.target.value)}
                            required
                        />
                        <InputError message={errors.roll_no} />
                    </div>
                </div>

                {/* EMAIL */}
                <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-gray-500 flex items-center gap-2 ml-1">
                        <Mail size={12} className="text-cyan-500" />{" "}
                        Institutional Email
                    </label>
                    <TextInput
                        type="email"
                        value={data.email}
                        className={`w-full bg-[#0B1120] border-gray-800 text-white focus:ring-cyan-500 ${errors.email ? "border-rose-500" : ""}`}
                        onChange={(e) => setData("email", e.target.value)}
                        required
                    />
                    <InputError message={errors.email} />
                </div>

                {/* MAJOR & YEAR */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black uppercase text-gray-500 flex items-center gap-2 ml-1">
                            <BookOpen size={12} className="text-cyan-500" />{" "}
                            Specialization
                        </label>
                        <select
                            value={data.major_id}
                            className={`w-full bg-[#0B1120] border-gray-800 rounded-xl text-gray-300 text-xs py-2.5 focus:border-cyan-500 focus:ring-0 ${errors.major_id ? "border-rose-500" : ""}`}
                            onChange={(e) =>
                                setData("major_id", e.target.value)
                            }
                            required
                        >
                            <option value="">Select Major</option>
                            {majors.map((m) => (
                                <option key={m.id} value={m.id}>
                                    {m.name}
                                </option>
                            ))}
                        </select>
                        <InputError message={errors.major_id} />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black uppercase text-gray-500 flex items-center gap-2 ml-1">
                            <GraduationCap
                                size={12}
                                className="text-cyan-500"
                            />{" "}
                            Academic Year
                        </label>
                        <select
                            value={data.year}
                            className={`w-full bg-[#0B1120] border-gray-800 rounded-xl text-gray-300 text-xs py-2.5 focus:border-cyan-500 focus:ring-0 ${errors.year ? "border-rose-500" : ""}`}
                            onChange={(e) => setData("year", e.target.value)}
                            required
                        >
                            <option value="">Select Year</option>
                            <option value="First Year">First Year</option>
                            <option value="Second Year">Second Year</option>
                            <option value="Third Year">Third Year</option>
                            <option value="Final Year">Final Year</option>
                        </select>
                        <InputError message={errors.year} />
                    </div>
                </div>

                {/* PASSWORD & CONFIRMATION */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black uppercase text-gray-500 ml-1">
                            Password
                        </label>
                        <TextInput
                            type="password"
                            value={data.password}
                            className={`w-full bg-[#0B1120] border-gray-800 text-white focus:ring-cyan-500 ${errors.password ? "border-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.1)]" : ""}`}
                            onChange={(e) =>
                                setData("password", e.target.value)
                            }
                            required
                        />
                        {/* Validation message like "The password field confirmation does not match" appears here */}
                        <InputError message={errors.password} />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black uppercase text-gray-500 ml-1">
                            Confirm Password
                        </label>
                        <TextInput
                            type="password"
                            value={data.password_confirmation}
                            className={`w-full bg-[#0B1120] border-gray-800 text-white focus:ring-cyan-500 ${errors.password ? "border-rose-500" : ""}`}
                            onChange={(e) =>
                                setData("password_confirmation", e.target.value)
                            }
                            required
                        />
                    </div>
                </div>

                <div className="pt-6 space-y-4">
                    <PrimaryButton
                        className="w-full justify-center bg-cyan-600 hover:bg-cyan-500 py-3.5 text-[10px] font-black uppercase tracking-[0.2em] transition-all shadow-lg shadow-cyan-900/20"
                        disabled={processing}
                    >
                        Register
                    </PrimaryButton>

                    <div className="text-center">
                        <Link
                            href={route("login")}
                            className="text-[10px] font-black uppercase text-gray-600 hover:text-cyan-400 transition-colors tracking-widest"
                        >
                            Already Authenticated? Sign In
                        </Link>
                    </div>
                </div>
            </form>
        </GuestLayout>
    );
}
