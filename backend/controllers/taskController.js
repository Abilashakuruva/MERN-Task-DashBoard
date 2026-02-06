const Task = require('../models/Task');

/* ================= CREATE TASK (ADMIN) ================= */
const createTask = async (req, res) => {
  const { title, description, assignedTo } = req.body;

  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: "Admin access only" });
    }

    const task = await Task.create({
      title,
      description,
      assignedTo,
      createdBy: req.user.id
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

/* ================= GET TASKS ================= */
const getTasks = async (req, res) => {
  try {
    let tasks;

    if (req.user.role === 'admin') {
      tasks = await Task.find()
        .populate('assignedTo', 'name email')
        .populate('createdBy', 'name email');
    } else {

      tasks = await Task.find({ assignedTo: req.user.id })

        .populate("assignedTo", "name email")
        .populate("createdBy", "name email");
    }

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

/* ================= UPDATE TASK ================= */
const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }

    // Admin OR assigned user
    if (
      req.user.role !== 'admin' &&
      task.assignedTo.toString() !== req.user.id
    ) {
      return res.status(403).json({ error: "Not authorized" });
    }

    const { title, description, assignedTo } = req.body;

    if (title) task.title = title;
    if (description) task.description = description;

    // Only admin can reassign
    if (assignedTo && req.user.role === 'admin') {
      task.assignedTo = assignedTo;
    }

    await task.save();
    res.json(task);

  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

/* ================= DELETE TASK ================= */
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }

    if (
      req.user.role !== 'admin' &&
      task.assignedTo.toString() !== req.user.id
    ) {
      return res.status(403).json({ error: "Not authorized" });
    }

    await task.deleteOne();
    res.json({ message: "Task deleted successfully" });

  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask
};
