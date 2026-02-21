import { Check, Trash2, Pencil } from "lucide-react";

export default function TaskCard({ task, onToggle, onDelete, onEdit }) {
    return (
        <div className={`group relative bg-white/5 border rounded-2xl p-5 transition-all duration-300 hover:bg-white/8 hover:shadow-xl hover:-translate-y-0.5 ${task.completed ? "border-green-500/30" : "border-white/10 hover:border-indigo-500/40"}`}>
            {/* Status Badge */}
            <div className="flex items-center justify-between mb-3">
                <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${task.completed ? "bg-green-500/15 text-green-400 border border-green-500/30" : "bg-yellow-500/15 text-yellow-400 border border-yellow-500/30"}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${task.completed ? "bg-green-400" : "bg-yellow-400"}`} />
                    {task.completed ? "Completed" : "Pending"}
                </span>
                <span className="text-slate-600 text-xs">
                    {new Date(task.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}
                </span>
            </div>

            {/* Title */}
            <h3 className={`font-semibold mb-1 leading-snug ${task.completed ? "line-through text-slate-500" : "text-white"}`}>
                {task.title}
            </h3>

            {task.description && (
                <p className="text-slate-500 text-sm line-clamp-2 mb-4">{task.description}</p>
            )}

            {/* Actions */}
            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-white/5">
                <button
                    onClick={() => onToggle(task)}
                    className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-all ${task.completed ? "bg-slate-700/50 text-slate-400 hover:bg-slate-700" : "bg-green-500/10 text-green-400 hover:bg-green-500/20 border border-green-500/20"}`}
                >
                    <Check size={13} /> {task.completed ? "Undo" : "Complete"}
                </button>
                <button
                    onClick={() => onEdit(task)}
                    className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 border border-indigo-500/20 transition-all"
                >
                    <Pencil size={13} /> Edit
                </button>
                <button
                    onClick={() => onDelete(task._id)}
                    className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20 transition-all ml-auto"
                >
                    <Trash2 size={13} /> Delete
                </button>
            </div>
        </div>
    );
}
