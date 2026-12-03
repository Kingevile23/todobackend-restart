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

            if (!task.priority) {
                task.priority = "Moyenne";
            }

            if (!task.category) {
                task.category = "Autres";
            }

            return task;
        }));
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erreur serveur" });
    }
};

// Ajouter une tâche
exports.createTodo = async (req, res) => {
    try {
        const { title, priority, category, dueDate } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: "Le titre est obligatoire."
            });
        }

        const todo = new Todo({
            title: title.trim(),
            userId: req.userId,
            status: "To do",
            completed: false,
            priority: priority || "Moyenne",
            category: category || "Autres",
            dueDate: dueDate || null
        });

        await todo.save();

        res.status(201).json(todo);
    } catch (error) {
        console.error(error);
        res.status(400).json({
            message: "Impossible de créer cette tâche.",
            error: error.message
        });
    }
};

// Modifier une tâche
exports.updateTodo = async (req, res) => {
    try {
        const { id } = req.params;

        // Autoriser uniquement ces champs
        const allowedFields = [
            "title",
            "status",
            "completed",
            "priority",
            "category",
            "dueDate"
        ];

        const updateData = {};

        allowedFields.forEach(field => {
            if (req.body[field] !== undefined) {
                updateData[field] = req.body[field];
            }
        });

        // Maintenir la cohérence entre status et completed
        if (updateData.status !== undefined) {
            updateData.completed = updateData.status === "Done";
        } else if (typeof updateData.completed === "boolean") {
            updateData.status = updateData.completed ? "Done" : "To do";
        }

        if (updateData.title !== undefined) {
            updateData.title = updateData.title.trim();

            if (!updateData.title) {
                return res.status(400).json({
                    message: "Le titre ne peut pas être vide."
                });
            }
        }

        const todo = await Todo.findOneAndUpdate(
            { _id: id, userId: req.userId },
            { $set: updateData },
            { new: true, runValidators: true }
        );

        if (!todo) {
            return res.status(404).json({
                message: "Tâche non trouvée."
            });
        }

        res.json(todo);
    } catch (error) {
        console.error(error);
        res.status(400).json({
            message: "Erreur lors de la modification.",
            error: error.message
        });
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
                message: "Tâche non trouvée."
            });
        }

        res.json({ message: "Tâche supprimée." });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erreur serveur." });
    }
};
