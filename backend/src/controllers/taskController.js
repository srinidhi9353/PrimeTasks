const Task = require("../models/Task");

// ── Create Task ────────────────────────────────────────────
exports.createTask = async (req, res, next) => {
  try {
    const { title, description } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ success: false, message: "Title is required" });
    }
    const task = await Task.create({
      title: title.trim(),
      description: description?.trim() || "",
      user: req.user.id,
    });
    res.status(201).json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};

// ── Get All Tasks (paginated + filtered) ───────────────────
exports.getTasks = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(50, parseInt(req.query.limit) || 10);
    const skip = (page - 1) * limit;

    const filter = { user: req.user.id, isDeleted: false };
    if (req.query.completed !== undefined) {
      filter.completed = req.query.completed === "true";
    }

    const [tasks, total] = await Promise.all([
      Task.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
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

// ── Get Single Task ────────────────────────────────────────
exports.getTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user.id,
      isDeleted: false,
    });
    if (!task)
      return res.status(404).json({ success: false, message: "Task not found" });
    res.json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};

// ── Update Task ────────────────────────────────────────────
exports.updateTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user.id,
      isDeleted: false,
    });
    if (!task)
      return res.status(404).json({ success: false, message: "Task not found" });

    const { title, description, completed } = req.body;
    if (title !== undefined) task.title = title.trim();
    if (description !== undefined) task.description = description.trim();
    if (completed !== undefined) task.completed = completed;

    await task.save();
    res.json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};

// ── Soft Delete ────────────────────────────────────────────
exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user.id,
      isDeleted: false,
    });
    if (!task)
      return res.status(404).json({ success: false, message: "Task not found" });

    task.isDeleted = true;
    task.deletedAt = new Date();
    await task.save();

    res.json({ success: true, message: "Task deleted" });
  } catch (err) {
    next(err);
  }
};
