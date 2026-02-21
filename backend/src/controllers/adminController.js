const User = require("../models/User");
const Task = require("../models/Task");

// ── GET all users ──────────────────────────────────────────
exports.getUsers = async (req, res, next) => {
    try {
        const users = await User.find().select("-password").sort({ createdAt: -1 });
        res.json({ success: true, data: users });
    } catch (err) {
        next(err);
    }
};

// ── GET all tasks (admin view) ─────────────────────────────
exports.getAllTasks = async (req, res, next) => {
    try {
        const page = Math.max(1, parseInt(req.query.page) || 1);
        const limit = Math.min(50, parseInt(req.query.limit) || 20);
        const skip = (page - 1) * limit;

        const filter = { isDeleted: false };

        const [tasks, total] = await Promise.all([
            Task.find(filter)
                .populate("user", "name email")
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit),
            Task.countDocuments(filter),
        ]);

        res.json({
            success: true,
            data: tasks,
            pagination: { page, limit, total, pages: Math.ceil(total / limit) },
        });
    } catch (err) {
        next(err);
    }
};

// ── DELETE user ────────────────────────────────────────────
exports.deleteUser = async (req, res, next) => {
    try {
        if (req.params.id === req.user.id) {
            return res.status(400).json({ success: false, message: "Cannot delete yourself" });
        }
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user)
            return res.status(404).json({ success: false, message: "User not found" });

        // Soft-delete all their tasks
        await Task.updateMany({ user: req.params.id }, { isDeleted: true });

        res.json({ success: true, message: "User and their tasks deleted" });
    } catch (err) {
        next(err);
    }
};

// ── PROMOTE user to ADMIN ──────────────────────────────────
exports.promoteUser = async (req, res, next) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            { role: "ADMIN" },
            { new: true }
        ).select("-password");

        if (!user)
            return res.status(404).json({ success: false, message: "User not found" });

        res.json({ success: true, message: `${user.email} promoted to ADMIN`, data: user });
    } catch (err) {
        next(err);
    }
};
