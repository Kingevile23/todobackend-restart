
const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    // Vérifier la présence du token
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Authentification requise. Token manquant."
        });
    }

    // Récupérer le token
    const token = authHeader.split(" ")[1];

    try {
        // Vérifier et décoder le token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Récupérer l'identifiant de l'utilisateur
        req.userId = decoded.id;

        // Passer au middleware suivant
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Token invalide ou expiré."
        });
    }
};

module.exports = authMiddleware;
