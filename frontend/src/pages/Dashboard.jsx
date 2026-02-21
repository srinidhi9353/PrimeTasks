import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { Menu, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { user } = useAuth();

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 flex">
            {/* Sidebar — desktop */}
            <aside className="hidden lg:flex flex-col w-64 border-r border-white/5 bg-white/2 shrink-0">
                <Sidebar />
            </aside>

            {/* Sidebar — mobile overlay */}
            {sidebarOpen && (
                <>
                    <div
                        className="fixed inset-0 bg-black/60 z-40 lg:hidden"
                        onClick={() => setSidebarOpen(false)}
                    />
                    <aside className="fixed top-0 left-0 h-full w-72 bg-slate-900 border-r border-white/10 z-50 lg:hidden">
                        <Sidebar onClose={() => setSidebarOpen(false)} />
                    </aside>
                </>
            )}

            {/* Main */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Top bar */}
                <header className="flex items-center gap-4 px-6 py-4 border-b border-white/5">
                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="lg:hidden text-slate-400 hover:text-white"
                    >
                        <Menu size={22} />
                    </button>
                    <div>
                        <p className="text-white font-semibold text-sm">
                            Welcome back, <span className="text-indigo-400">{user?.name}</span> 👋
                        </p>
                        <p className="text-slate-600 text-xs">{new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}</p>
                    </div>
                    {user?.role === "ADMIN" && (
                        <span className="ml-auto inline-flex items-center gap-1 bg-purple-500/15 text-purple-400 border border-purple-500/30 text-xs font-bold px-3 py-1 rounded-full">
                            ⚡ ADMIN
                        </span>
                    )}
                </header>

                {/* Page content */}
                <main className="flex-1 p-6 overflow-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
