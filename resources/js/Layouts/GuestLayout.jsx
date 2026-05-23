// resources/js/Layouts/GuestLayout.jsx
import Navbar from "@/Components/Navbar";

export default function GuestLayout({ children }) {
    return (
        // 1. Main container: ensure it fills the whole screen
        <div className="min-h-screen bg-[#0B1120] flex flex-col">
            {/* 2. Navbar stays at the very top */}
            <Navbar />

            {/* 3. Centering Wrapper: flex-1 takes up the remaining space */}
            <div className="flex-1 flex flex-col items-center justify-center p-6">
                {/* 4. The actual Login/Register Box */}
                <div className="w-full sm:max-w-md bg-[#161E2E] px-8 py-10 shadow-2xl rounded-2xl border border-gray-800 transition-all">
                    {children}
                </div>

                {/* Optional: Footer or sub-text below the box */}
                <p className="mt-8 text-gray-600 text-[10px] uppercase tracking-[0.2em]">
                    University Activity Management System
                </p>
            </div>
        </div>
    );
}
