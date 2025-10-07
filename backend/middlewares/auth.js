const jwt = require('jsonwebtoken');
require('dotenv').config();

// Vérifie le token dans le header Authorization
exports.verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader) return res.status(401).json({ message: 'Token manquant' });

  const token = authHeader.split(' ')[1]; // format: "Bearer <token>"

  if (!token) return res.status(401).json({ message: 'Token invalide' });

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ message: 'Token invalide ou expiré' });

    // Ajoute les infos du token à la requête
    req.user = {
      id: decoded.id,
      role: decoded.role
    };
    next();
  });
};

// Middleware pour autoriser un rôle spécifique
exports.requireRole = (role) => {
  return (req, res, next) => {
    console.log("🧠 Rôle reçu dans le token :", req.user.role, "| Rôle attendu :", role);

    if (req.user.role !== role) {
      return res.status(403).json({ message: `Accès interdit pour le rôle ${req.user.role}` });
    }
    next();
  };
};
