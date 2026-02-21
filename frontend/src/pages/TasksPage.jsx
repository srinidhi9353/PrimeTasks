import { useState, useEffect, useCallback } from "react";
import api from "../api";
import toast from "react-hot-toast";
import TaskCard from "../components/TaskCard";
import Modal from "../components/Modal";
import { Plus, RefreshCw, Filter, Loader2, ClipboardList } from "lucide-react";

export default function TasksPage() {
    const [tasks, setTasks] = useState([]);
    const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
    const [filter, setFilter] = useState("all");
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editTask, setEditTask] = useState(null);
    const [form, setForm] = useState({ title: "", description: "" });
    const [saving, setSaving] = useState(false);

    const fetchTasks = useCallback(async (page = 1) => {
        setLoading(true);
        try {
            const params = { page, limit: 9 };
            if (filter !== "all") params.completed = filter === "completed";
            const { data } = await api.get("/tasks", { params });
            setTasks(data.data);
            setPagination(data.pagination);
        } catch {
            toast.error("Failed to load tasks");
        } finally {
            setLoading(false);
        }
    }, [filter]);

    useEffect(() => { fetchTasks(1); }, [fetchTasks]);

    const openCreate = () => { setEditTask(null); setForm({ title: "", description: "" }); setShowModal(true); };
    const openEdit = (task) => { setEditTask(task); setForm({ title: task.title, description: task.description }); setShowModal(true); };

    const handleSave = async (e) => {
        e.preventDefault();
        if (!form.title.trim()) return toast.error("Title is required");
        setSaving(true);
        try {
            if (editTask) {
                const { data } = await api.put(`/tasks/${editTask._id}`, form);
                setTasks((prev) => prev.map((t) => (t._id === editTask._id ? data.data : t)));
                toast.success("Task updated");
            } else {
                const { data } = await api.post("/tasks", form);
                setTasks((prev) => [data.data, ...prev]);
                toast.success("Task created");
            }
            setShowModal(false);
        } catch (err) {
            toast.error(err?.response?.data?.message || "Failed to save task");
        } finally {
            setSaving(false);
        }
    };

    const handleToggle = async (task) => {
        try {
            const { data } = await api.put(`/tasks/${task._id}`, { completed: !task.completed });
            setTasks((prev) => prev.map((t) => (t._id === task._id ? data.data : t)));
            toast.success(data.data.completed ? "Marked as complete ✓" : "Marked as pending");
        } catch {
            toast.error("Failed to update task");
        }
    };

    const handleDelete = async (id) => {
        try {
            await api.delete(`/tasks/${id}`);
            setTasks((prev) => prev.filter((t) => t._id !== id));
            toast.success("Task deleted");
        } catch {
            toast.error("Failed to delete task");
        }
    };

    const filterBtns = [
        { key: "all", label: "All" },
        { key: "pending", label: "Pending" },
        { key: "completed", label: "Completed" },
    ];

    return (
        <div>
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-white font-bold text-2xl flex items-center gap-2">
                        <ClipboardList size={24} className="text-indigo-400" /> My Tasks
                    </h1>
                    <p className="text-slate-500 text-sm mt-0.5">{pagination.total} task{pagination.total !== 1 ? "s" : ""} total</p>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={() => fetchTasks(pagination.page)} className="p-2.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-all">
                        <RefreshCw size={16} />
                    </button>
                    <button onClick={openCreate} className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold px-4 py-2.5 rounded-xl hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-indigo-500/25 text-sm">
                        <Plus size={16} /> New Task
                    </button>
                </div>
            </div>

            {/* Filters */}
            <div className="flex gap-2 mb-6">
                {filterBtns.map(({ key, label }) => (
                    <button
                        key={key}
                        onClick={() => setFilter(key)}
                        className={`flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-xl border transition-all ${filter === key ? "bg-indigo-500/20 border-indigo-500/40 text-indigo-300" : "border-white/10 text-slate-400 hover:border-white/20 hover:text-white"}`}
                    >
                        <Filter size={13} /> {label}
                    </button>
                ))}
            </div>

            {/* Task Grid */}
            {loading ? (
                <div className="flex justify-center items-center py-24">
                    <Loader2 size={32} className="animate-spin text-indigo-400" />
                </div>
            ) : tasks.length === 0 ? (
                <div className="text-center py-24">
                    <div className="text-6xl mb-4">🗂️</div>
                    <p className="text-slate-400 font-medium">No tasks found</p>
                    <p className="text-slate-600 text-sm mt-1">Create your first task using the button above</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {tasks.map((task) => (
                        <TaskCard key={task._id} task={task} onToggle={handleToggle} onDelete={handleDelete} onEdit={openEdit} />
                    ))}
                </div>
            )}

            {/* Pagination */}
            {pagination.pages > 1 && (
                <div className="flex justify-center items-center gap-3 mt-8">
                    <button
                        disabled={pagination.page <= 1}
                        onClick={() => fetchTasks(pagination.page - 1)}
                        className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-white border border-white/10 hover:border-white/20 rounded-xl disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                    >
                        ← Prev
                    </button>
                    <span className="text-slate-400 text-sm">Page {pagination.page} of {pagination.pages}</span>
                    <button
                        disabled={pagination.page >= pagination.pages}
                        onClick={() => fetchTasks(pagination.page + 1)}
                        className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-white border border-white/10 hover:border-white/20 rounded-xl disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                    >
                        Next →
                    </button>
                </div>
            )}

            {/* Create/Edit Modal */}
            {showModal && (
                <Modal title={editTask ? "Edit Task" : "New Task"} onClose={() => setShowModal(false)}>
                    <form onSubmit={handleSave} className="space-y-4">
                        <div>
                            <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Title *</label>
                            <input
                                type="text"
                                placeholder="Task title..."
                                value={form.title}
                                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                                autoFocus
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-sm transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Description</label>
                            <textarea
                                rows={3}
                                placeholder="Optional description..."
                                value={form.description}
                                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-sm resize-none transition-all"
                            />
                        </div>
                        <div className="flex gap-3 pt-2">
                            <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 rounded-xl border border-white/10 text-slate-400 hover:text-white hover:border-white/20 font-medium text-sm transition-all">
                                Cancel
                            </button>
                            <button type="submit" disabled={saving} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold text-sm hover:opacity-90 disabled:opacity-50 transition-all shadow-lg shadow-indigo-500/20">
                                {saving ? <Loader2 size={16} className="animate-spin" /> : editTask ? "Save Changes" : "Create Task"}
                            </button>
                        </div>
                    </form>
                </Modal>
            )}
        </div>
    );
}
