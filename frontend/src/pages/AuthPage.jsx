import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import toast from "react-hot-toast";
import { Zap, Mail, Lock, User, ArrowRight, Loader2 } from "lucide-react";

const API = "http://localhost:5000/api/v1";

export default function AuthPage() {
    const [tab, setTab] = useState("login");
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (tab === "register") {
                await axios.post(`${API}/auth/register`, form);
                toast.success("Account created! Please log in.");
                setTab("login");
                setForm((f) => ({ ...f, name: "" }));
            } else {
                const { data } = await axios.post(`${API}/auth/login`, { email: form.email, password: form.password });
                login(data);
                toast.success(`Welcome back, ${data.user.name}!`);
                navigate("/dashboard");
            }
        } catch (err) {
            toast.error(err?.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 flex">
            {/* Left Panel — branding */}
            <div className="hidden lg:flex flex-col justify-between w-1/2 p-12 relative overflow-hidden">
                {/* Background orbs */}
                <div className="absolute top-0 left-0 w-full h-full">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />
                    <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl" />
                </div>

                <div className="relative z-10">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                            <Zap size={20} className="text-white" />
                        </div>
                        <span className="text-white font-bold text-xl">Prime Tasks</span>
                    </div>
                </div>

                <div className="relative z-10">
                    <h1 className="text-5xl font-extrabold text-white leading-tight mb-4">
                        Manage tasks
                        <span className="block bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                            like a pro.
                        </span>
                    </h1>
                    <p className="text-slate-400 text-lg leading-relaxed">
                        Full-stack task management with JWT authentication, role-based access, and a beautiful UI built for PrimeTrade.
                    </p>
                </div>

                <div className="relative z-10 grid grid-cols-2 gap-4">
                    {[
                        { label: "JWT Auth", desc: "15m access + 7d refresh" },
                        { label: "Role-Based", desc: "USER and ADMIN roles" },
                        { label: "Secure API", desc: "Helmet + Rate limiting" },
                        { label: "Swagger", desc: "Full API docs" },
                    ].map((f) => (
                        <div key={f.label} className="bg-white/5 border border-white/10 rounded-xl p-4">
                            <p className="text-white font-semibold text-sm">{f.label}</p>
                            <p className="text-slate-500 text-xs mt-0.5">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Panel — auth form */}
            <div className="flex-1 flex items-center justify-center p-6">
                <div className="w-full max-w-md">
                    {/* Mobile logo */}
                    <div className="flex lg:hidden items-center gap-2 mb-8 justify-center">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                            <Zap size={16} className="text-white" />
                        </div>
                        <span className="text-white font-bold">Prime Tasks</span>
                    </div>

                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
                        {/* Tab Toggle */}
                        <div className="flex bg-white/5 rounded-xl p-1 mb-8 border border-white/10">
                            {["login", "register"].map((t) => (
                                <button
                                    key={t}
                                    onClick={() => setTab(t)}
                                    className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 capitalize ${tab === t ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25" : "text-slate-400 hover:text-white"}`}
                                >
                                    {t === "login" ? "Sign In" : "Create Account"}
                                </button>
                            ))}
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {tab === "register" && (
                                <div>
                                    <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Full Name</label>
                                    <div className="relative">
                                        <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                                        <input
                                            type="text"
                                            placeholder="John Doe"
                                            value={form.name}
                                            onChange={set("name")}
                                            className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm"
                                        />
                                    </div>
                                </div>
                            )}

                            <div>
                                <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Email</label>
                                <div className="relative">
                                    <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <input
                                        type="email"
                                        placeholder="you@example.com"
                                        value={form.email}
                                        onChange={set("email")}
                                        required
                                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Password</label>
                                <div className="relative">
                                    <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <input
                                        type="password"
                                        placeholder="••••••••"
                                        value={form.password}
                                        onChange={set("password")}
                                        required
                                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-bold py-3.5 rounded-xl hover:opacity-90 active:scale-95 transition-all duration-200 shadow-lg shadow-indigo-500/25 disabled:opacity-50 mt-2"
                            >
                                {loading ? (
                                    <Loader2 size={18} className="animate-spin" />
                                ) : (
                                    <>
                                        {tab === "login" ? "Sign In" : "Create Account"}
                                        <ArrowRight size={18} />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>

                    <p className="text-center text-slate-600 text-xs mt-6">
                        Swagger API Docs →{" "}
                        <a href="http://localhost:5000/api-docs" target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline">
                            /api-docs
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
}
