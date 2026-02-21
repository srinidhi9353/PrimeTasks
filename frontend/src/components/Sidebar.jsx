import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LayoutDashboard, CheckSquare, Shield, LogOut, Zap } from "lucide-react";
import toast from "react-hot-toast";

const navItem = "flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-all duration-200 font-medium text-sm";
const activeNav = "flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-white border border-indigo-500/30 font-medium text-sm";

export default function Sidebar({ onClose }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        toast.success("Logged out");
        navigate("/auth");
    };

    return (
        <div className="flex flex-col h-full p-4">
            {/* Logo */}
            <div className="flex items-center gap-3 px-2 mb-8">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                    <Zap size={18} className="text-white" />
                </div>
                <div>
                    <p className="text-white font-bold text-sm leading-none">Prime Tasks</p>
                    <p className="text-slate-500 text-xs">{user?.role}</p>
                </div>
            </div>

            {/* Nav */}
            <nav className="flex flex-col gap-1 flex-1">
                <NavLink
                    to="/dashboard"
                    className={({ isActive }) => isActive ? activeNav : navItem}
                    onClick={onClose}
                >
                    <LayoutDashboard size={18} /> Dashboard
                </NavLink>

                <NavLink
                    to="/tasks"
                    className={({ isActive }) => isActive ? activeNav : navItem}
                    onClick={onClose}
                >
                    <CheckSquare size={18} /> My Tasks
                </NavLink>

                {user?.role === "ADMIN" && (
                    <NavLink
                        to="/admin"
                        className={({ isActive }) => isActive ? activeNav : navItem}
                        onClick={onClose}
                    >
                        <Shield size={18} /> Admin Panel
                    </NavLink>
                )}
            </nav>

            {/* User + Logout */}
            <div className="border-t border-white/10 pt-4">
                <div className="px-2 mb-3">
                    <p className="text-white text-sm font-semibold truncate">{user?.name}</p>
                    <p className="text-slate-500 text-xs truncate">{user?.email}</p>
                </div>
                <button onClick={handleLogout} className={navItem + " w-full text-red-400 hover:text-red-300 hover:bg-red-500/10"}>
                    <LogOut size={18} /> Logout
                </button>
            </div>
        </div>
    );
}
