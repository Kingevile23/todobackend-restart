
const Todo = require("../models/Todo");

// Récupérer les statistiques du tableau de bord
exports.getDashboardStats = async (req, res) => {
    try {
        const userId = req.userId;

        // Récupérer les statistiques en parallèle
        const [
            totalTasks,
            completedTasks,
            inProgressTasks,
            pendingTasks
        ] = await Promise.all([

            Todo.countDocuments({ userId }),

            Todo.countDocuments({
                userId,
                $or: [
                    { status: "Done" },
                    { completed: true }
                ]
            }),

            Todo.countDocuments({
                userId,
                status: "In progress",
                completed: { $ne: true }
            }),

            Todo.countDocuments({
                userId,
                status: "To do",
                completed: { $ne: true }
            })

        ]);

        // Calcul du pourcentage de progression
        const progressRate = totalTasks > 0
            ? Math.round((completedTasks / totalTasks) * 100)
            : 0;

        // Envoyer les résultats
        res.status(200).json({
            success: true,
            stats: {
                totalTasks,
                completedTasks,
                inProgressTasks,
                pendingTasks,
                progressRate
            }
        });

    } catch (error) {
        console.error("Erreur Dashboard :", error);

        res.status(500).json({
            success: false,
            message: "Impossible de récupérer les statistiques."
        });
    }
};
