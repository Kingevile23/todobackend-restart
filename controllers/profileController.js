
const User = require("../models/User");

// Récupérer les informations du profil
exports.getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.userId).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "Utilisateur introuvable"
            });
        }

        res.status(200).json(user);

    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la récupération du profil"
        });
    }
};

// Modifier les informations du profil
exports.updateProfile = async (req, res) => {
    try {
        const { name, avatar } = req.body;

        const updates = {};

        if (typeof name === "string" && name.trim()) {
            updates.name = name.trim();
        }

        if (typeof avatar === "string") {
            updates.avatar = avatar.trim();
        }

        const user = await User.findByIdAndUpdate(
            req.userId,
            { $set: updates },
            { new: true, runValidators: true }
        ).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "Utilisateur introuvable"
            });
        }

        res.status(200).json({
            message: "Profil mis à jour",
            user
        });

    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la modification du profil"
        });
    }
};
