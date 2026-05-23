import { Link, usePage } from "@inertiajs/react";
import { LayoutDashboard, LogOut } from "lucide-react";

export default function Navbar() {
    const { auth } = usePage().props;

    return (
        <nav className="border-b border-gray-800 bg-[#0B1120]/80 backdrop-blur-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
                {/* Logo Section */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(6,182,212,0.4)] group-hover:scale-110 transition-transform">
                        U
                    </div>
                    <span className="text-xl font-extrabold tracking-tight text-white uppercase italic">
                        Uni<span className="text-cyan-400">Activity</span>
                    </span>
                </Link>

                {/* Auth Links Section */}
                <div className="flex items-center gap-4">
                    {auth.user ? (
                        <div className="flex items-center gap-6">
                            {/* Dashboard Link: ONLY for students */}
                            {auth.user.role === "student" && (
                                <Link
                                    href={route("student.dashboard")}
                                    className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-cyan-400 transition border-r border-gray-800 pr-6"
                                >
                                    <LayoutDashboard size={14} />
                                    My Dashboard
                                </Link>
                            )}

                            {/* User Info Display */}
                            <div className="hidden md:flex flex-col items-end leading-none">
                                <span className="text-[10px] text-gray-500 font-black uppercase tracking-tighter mb-1">
                                    {auth.user.role} Profile
                                </span>
                                <span className="text-sm text-cyan-400 font-bold">
                                    {auth.user.name}
                                </span>
                            </div>

                            {/* Logout */}
                            <Link
                                href={route("logout")}
                                method="post"
                                as="button"
                                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-rose-500 hover:text-rose-400 transition bg-rose-500/5 px-4 py-2 rounded-lg border border-rose-500/10 active:scale-95"
                            >
                                <LogOut size={14} />
                                Logout
                            </Link>
                        </div>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Link
                                href={route("login")}
                                className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-cyan-400 transition px-2"
                            >
                                Login
                            </Link>
                            <Link
                                href={route("register")}
                                className="bg-white text-black px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition shadow-xl shadow-white/5 hover:bg-cyan-400 active:scale-95"
                            >
                                Register
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}
