
const express = require("express");
const Task = require("../models/Task");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Create Task
router.post("/", authMiddleware, async (req, res) => {
    try {
        const { title, description, dueDate, priority } = req.body;

        const task = await Task.create({
            title,
            description,
            dueDate,
            priority,
            userId: req.user.id
        });

        res.status(201).json({
            message: "Task created successfully",
            task
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get All Tasks
router.get("/", authMiddleware, async (req, res) => {
    try {
        const tasks = await Task.find({
            userId: req.user.id
        });

        res.json(tasks);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get Single Task
router.get("/:id", authMiddleware, async (req, res) => {
    try {
        const task = await Task.findOne({
            _id: req.params.id,
            userId: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.json(task);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update Task
router.put("/:id", authMiddleware, async (req, res) => {
    try {
        const { title, description, dueDate, status, priority } = req.body;

        const task = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.user.id
            },
            { title, description, dueDate, status, priority },
            { returnDocument: "after", runValidators: true }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.json({
            message: "Task updated successfully",
            task
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete Task
router.delete("/:id", authMiddleware, async (req, res) => {
    try {
        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            userId: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
