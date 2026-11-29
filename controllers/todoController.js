/*
const Todo = require("../models/Todo");

exports.getTodos = async (req, res) => {
    const todos = await Todo.find({ userId: req.userId });
    res.json(todos);
};

exports.createTodo = async (req, res) => {
    const { title } = req.body;

    const todo = new Todo({
        title,
        userId: req.userId
    });

    await todo.save();
    res.status(201).json(todo);
};

exports.updateTodo = async (req, res) => {
    try {
        const { id } = req.params;

        const todo = await Todo.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        );

        if (!todo) {
            return res.status(404).json({
                message: "Tâche non trouvée"
            });
        }

        res.json({
            message: "Tâche mise à jour avec succès",
            todo
        });
    } catch (error) {
        res.status(500).json({
            message: "Erreur serveur"
        });
    }
};

exports.deleteTodo = async (req, res) => {
    await Todo.findOneAndDelete({
        _id: req.params.id,
        userId: req.userId
    });

    res.json({
        message: "Tâche supprimée"
    });
};*/


const Todo = require("../models/Todo");

// Récupérer les tâches
exports.getTodos = async (req, res) => {
    try {
        const todos = await Todo.find({ userId: req.userId });

        res.json(todos.map(todo => {
            const task = todo.toObject();

            // Compatibilité avec les anciennes tâches
            if (!task.status) {
                task.status = task.completed ? "Done" : "To do";
            }

            return task;
        }));
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};

// Ajouter une tâche
exports.createTodo = async (req, res) => {
    try {
        const { title } = req.body;

        const todo = new Todo({
            title,
            userId: req.userId,
            status: "To do",
            completed: false
        });

        await todo.save();

        res.status(201).json(todo);
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};

// Modifier une tâche
exports.updateTodo = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = { ...req.body };

        if (updateData.status) {
            updateData.completed = updateData.status === "Done";
        } else if (typeof updateData.completed === "boolean") {
            updateData.status = updateData.completed ? "Done" : "To do";
        }

        const todo = await Todo.findOneAndUpdate(
            { _id: id, userId: req.userId },
            { $set: updateData },
            { new: true, runValidators: true }
        );

        if (!todo) {
            return res.status(404).json({
                message: "Tâche non trouvée"
            });
        }

        res.json(todo);
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};

// Supprimer une tâche
exports.deleteTodo = async (req, res) => {
    try {
        const todo = await Todo.findOneAndDelete({
            _id: req.params.id,
            userId: req.userId
        });

        if (!todo) {
            return res.status(404).json({
                message: "Tâche non trouvée"
            });
        }

        res.json({ message: "Tâche supprimée" });
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};
