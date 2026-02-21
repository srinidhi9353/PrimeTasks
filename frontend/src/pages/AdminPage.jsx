import { useState, useEffect } from "react";
import api from "../api";
import toast from "react-hot-toast";
import { Shield, Users, Trash2, Crown, Loader2, RefreshCw } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function AdminPage() {
    const { user: me } = useAuth();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [actionId, setActionId] = useState(null);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const { data } = await api.get("/admin/users");
            setUsers(data.data);
        } catch {
            toast.error("Failed to load users");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchUsers(); }, []);

    const handlePromote = async (userId, email) => {
        if (!window.confirm(`Promote ${email} to ADMIN?`)) return;
        setActionId(userId);
        try {
            const { data } = await api.put(`/admin/users/${userId}/promote`);
            setUsers((prev) => prev.map((u) => (u._id === userId ? data.data : u)));
            toast.success(`${email} promoted to ADMIN!`);
        } catch (err) {
            toast.error(err?.response?.data?.message || "Failed to promote user");
        } finally {
            setActionId(null);
        }
    };

    const handleDelete = async (userId, email) => {
        if (!window.confirm(`Delete user ${email}? This will also delete all their tasks.`)) return;
        setActionId(userId);
        try {
            await api.delete(`/admin/users/${userId}`);
            setUsers((prev) => prev.filter((u) => u._id !== userId));
            toast.success("User deleted");
        } catch (err) {
            toast.error(err?.response?.data?.message || "Failed to delete user");
        } finally {
            setActionId(null);
        }
    };

    const stats = {
        total: users.length,
        admins: users.filter((u) => u.role === "ADMIN").length,
        users: users.filter((u) => u.role === "USER").length,
    };

    return (
        <div>
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-white font-bold text-2xl flex items-center gap-2">
                        <Shield size={24} className="text-purple-400" /> Admin Panel
                    </h1>
                    <p className="text-slate-500 text-sm mt-0.5">Manage users and roles</p>
                </div>
                <button onClick={fetchUsers} className="p-2.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-all">
                    <RefreshCw size={16} />
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                    { label: "Total Users", value: stats.total, color: "indigo" },
                    { label: "Admins", value: stats.admins, color: "purple" },
                    { label: "Regular Users", value: stats.users, color: "blue" },
                ].map(({ label, value, color }) => (
                    <div key={label} className="bg-white/5 border border-white/10 rounded-2xl p-5">
                        <p className={`text-3xl font-bold text-${color}-400`}>{value}</p>
                        <p className="text-slate-500 text-sm mt-1">{label}</p>
                    </div>
                ))}
            </div>

            {/* Users Table */}
            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                <div className="px-6 py-4 border-b border-white/5 flex items-center gap-2">
                    <Users size={16} className="text-slate-400" />
                    <h2 className="text-white font-semibold text-sm">All Users</h2>
                </div>

                {loading ? (
                    <div className="flex justify-center py-16">
                        <Loader2 size={28} className="animate-spin text-indigo-400" />
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-white/5">
                                    <th className="text-left text-slate-500 text-xs font-semibold uppercase tracking-wider px-6 py-3">User</th>
                                    <th className="text-left text-slate-500 text-xs font-semibold uppercase tracking-wider px-6 py-3">Role</th>
                                    <th className="text-left text-slate-500 text-xs font-semibold uppercase tracking-wider px-6 py-3">Joined</th>
                                    <th className="text-right text-slate-500 text-xs font-semibold uppercase tracking-wider px-6 py-3">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((u, i) => (
                                    <tr key={u._id} className={`border-b border-white/5 hover:bg-white/3 transition-colors ${i % 2 === 0 ? "" : "bg-white/2"}`}>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500/30 to-purple-500/30 border border-indigo-500/20 flex items-center justify-center font-bold text-indigo-300 text-sm">
                                                    {u.name?.[0]?.toUpperCase() || "?"}
                                                </div>
                                                <div>
                                                    <p className="text-white text-sm font-medium">{u.name}</p>
                                                    <p className="text-slate-500 text-xs">{u.email}</p>
                                                </div>
                                                {u._id === me?.id && (
                                                    <span className="text-xs bg-indigo-500/15 text-indigo-400 border border-indigo-500/25 px-2 py-0.5 rounded-full">You</span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border ${u.role === "ADMIN" ? "bg-purple-500/15 text-purple-300 border-purple-500/30" : "bg-blue-500/15 text-blue-300 border-blue-500/30"}`}>
                                                {u.role === "ADMIN" && <Crown size={11} />}
                                                {u.role}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-slate-500 text-sm">
                                            {new Date(u.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-end gap-2">
                                                {u.role !== "ADMIN" && (
                                                    <button
                                                        onClick={() => handlePromote(u._id, u.email)}
                                                        disabled={actionId === u._id}
                                                        className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 border border-purple-500/20 transition-all disabled:opacity-40"
                                                    >
                                                        {actionId === u._id ? <Loader2 size={11} className="animate-spin" /> : <Crown size={11} />}
                                                        Promote
                                                    </button>
                                                )}
                                                {u._id !== me?.id && (
                                                    <button
                                                        onClick={() => handleDelete(u._id, u.email)}
                                                        disabled={actionId === u._id}
                                                        className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20 transition-all disabled:opacity-40"
                                                    >
                                                        {actionId === u._id ? <Loader2 size={11} className="animate-spin" /> : <Trash2 size={11} />}
                                                        Delete
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
