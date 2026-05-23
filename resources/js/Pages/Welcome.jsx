import React from "react";
import { Link, Head, router, usePage } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";

export default function Welcome({ activities, categories, filters }) {
    const { auth } = usePage().props;

    const handleJoin = (activityId) => {
        if (!auth.user) {
            router.get(route("login"));
            return;
        }

        // Use a proper confirm dialog for a better UX
        if (confirm("Would you like to register for this activity?")) {
            router.post(
                route("student.join", activityId),
                {},
                {
                    preserveScroll: true,
                },
            );
        }
    };

    return (
        <div className="min-h-screen bg-[#0B1120] text-gray-100 selection:bg-cyan-500/30">
            <Head title="Explore Activities" />
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <header className="mb-12">
                    <h2 className="text-5xl font-black mb-4 tracking-tighter bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">
                        EXPLORE EVENTS
                    </h2>
                    <p className="text-gray-400 max-w-2xl text-lg leading-relaxed">
                        The central hub for university workshops, sports, and
                        seminars. Sign in to secure your spot.
                    </p>
                </header>

                {/* Categories Tab System */}
                <div className="flex flex-wrap items-center gap-2 mb-12">
                    <Link
                        href={route("home")}
                        className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all border ${!filters.category ? "bg-white text-black border-white shadow-xl shadow-white/10" : "bg-gray-900 border-gray-800 text-gray-500 hover:border-gray-600"}`}
                    >
                        All Activities
                    </Link>
                    {categories.map((cat) => (
                        <Link
                            key={cat.id}
                            href={route("home", { category: cat.slug })}
                            className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all border ${filters.category === cat.slug ? "bg-cyan-500 border-cyan-500 text-white shadow-lg shadow-cyan-500/20" : "bg-gray-900 border-gray-800 text-gray-500 hover:border-gray-600"}`}
                        >
                            {cat.name}
                        </Link>
                    ))}
                </div>

                {activities.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        
                        {activities.map((activity) => (
                            <div
                                key={activity.id}
                                className="group bg-[#111827] rounded-[2.5rem] border border-gray-800/50 p-8 flex flex-col h-full hover:shadow-[0_0_50px_-12px_rgba(6,182,212,0.15)] transition-all duration-500"
                            >
                                <div className="flex justify-between items-start mb-6">
                                    <span className="px-3 py-1 bg-gray-800 text-gray-400 text-[9px] font-black uppercase tracking-[0.2em] rounded-lg border border-gray-700">
                                        {activity.category?.name || "General"}
                                    </span>
                                </div>

                                <h3 className="text-2xl font-black text-white mb-3 group-hover:text-cyan-400 transition-colors tracking-tight uppercase">
                                    {activity.title}
                                </h3>

                                <p className="text-gray-500 text-sm mb-8 flex-grow line-clamp-3 leading-relaxed font-medium">
                                    {activity.description}
                                </p>

                                <div className="pt-6 border-t border-gray-800/50 flex items-center justify-between">
                                    <div className="flex flex-col">
                                        <span className="text-gray-600 text-[8px] font-black uppercase tracking-[0.2em]">
                                            Schedule
                                        </span>
                                        <span className="text-xs font-bold text-gray-300">
                                            {activity.start_time
                                                ? new Date(
                                                      activity.start_time,
                                                  ).toLocaleDateString(
                                                      undefined,
                                                      {
                                                          month: "short",
                                                          day: "numeric",
                                                      },
                                                  )
                                                : "TBA"}
                                        </span>
                                    </div>

                                    {/* Public site only shows "View Details" */}
                                    <Link
                                        href={route(
                                            "activities.show",
                                            activity.id,
                                        )}
                                        className="px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all bg-gray-800 text-white hover:bg-cyan-600 shadow-xl"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-32 bg-[#111827] rounded-[3rem] border border-dashed border-gray-800">
                        <p className="text-gray-500 font-black uppercase tracking-widest text-xs">
                            No active events found
                        </p>
                    </div>
                )}
            </main>
        </div>
    );
}

const MapPinIcon = ({ className }) => (
    <svg
        className={className}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
    >
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
    </svg>
);
