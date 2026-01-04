const {Task} = require("../models");

exports.createTask = async (req, res) => {
    const {task, priority, due_date} = req.body;
    const userId = req.user.id;

    try {
        const newTask = await Task.create({
            task, priority: priority || "medium",  // Default priority
            due_date: due_date || null,      // Null if no due date specified
            user_id: userId
        });
        res.status(201).json(newTask);
    } catch (error) {
        console.error(error);
        res.status(400).json({error: "Task creation failed"});
    }
};

exports.updateTask = async (req, res) => {
    const {id} = req.params;
    const {task, priority, due_date, completed} = req.body;

    try {
        const existingTask = await Task.findByPk(id);
        if (!existingTask) return res.status(404).json({error: "Task not found"});

        existingTask.task = task !== undefined ? task : existingTask.task;
        existingTask.priority = priority || existingTask.priority;
        existingTask.due_date = due_date || existingTask.due_date;
        existingTask.completed = completed !== undefined ? completed : existingTask.completed;

        if (completed) {
            existingTask.completed_on = new Date();
        } else {
            existingTask.completed_on = null;
        }

        await existingTask.save();
        res.json(existingTask);
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Task update failed"});
    }
};

exports.deleteTask = async (req, res) => {
    const {id} = req.params;

    try {
        const task = await Task.findByPk(id);
        if (!task) return res.status(404).json({error: "Task not found"});

        await task.destroy();
        res.json({message: "Task deleted successfully"});
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Task deletion failed"});
    }
};

exports.markTaskAsCompleted = async (req, res) => {
    const {id} = req.params;

    try {
        const task = await Task.findByPk(id);
        if (!task) return res.status(404).json({error: "Task not found"});

        task.completed = true;
        task.completed_on = new Date();
        await task.save();

        res.json({message: "Task marked as completed", task});
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Failed to mark task as completed"});
    }
};

exports.getTasks = async (req, res) => {
    const userId = req.user.id;
    const {status, sort, page = 1, limit = 10} = req.query;  // Default to page 1, 10 tasks per page

    // Set up filters
    let filters = {user_id: userId};
    if (status) {
        filters.completed = status === "completed";
    }

    // Set up sorting order
    let order = [];
    if (sort === "priority") {
        order.push(["priority", "ASC"]);
    } else if (sort === "due_date") {
        order.push(["due_date", "ASC"]);
    } else if (sort === "created_at") {
        order.push(["created_at", "DESC"]);
    }

    // Calculate pagination values
    const offset = (page - 1) * limit;

    try {
        const {rows: tasks, count: totalTasks} = await Task.findAndCountAll({
            where: filters, order: order, limit: parseInt(limit), offset: parseInt(offset)
        });

        const totalPages = Math.ceil(totalTasks / limit);
        res.json({
            tasks, pagination: {
                totalTasks, totalPages, currentPage: parseInt(page), tasksPerPage: parseInt(limit)
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Failed to retrieve tasks"});
    }
};





