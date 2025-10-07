const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

require('dotenv').config();

exports.register = async (req, res) => {
  const { nom, prénom, email, motdepasse, role } = req.body;

  try {
    // Vérifie si l'utilisateur existe déjà
    const userExist = await User.findOne({ where: { email } });
    if (userExist) return res.status(400).json({ message: 'Email déjà utilisé' });

    // Hachage du mot de passe
    const hashedPassword = await bcrypt.hash(motdepasse, 10);

    // Création de l'utilisateur
    const newUser = await User.create({
      nom,
      prénom,
      email,
      motdepasse: hashedPassword,
      role
    });

    res.status(201).json({ message: 'Compte créé avec succès', user: newUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.login = async (req, res) => {
  const { email, motdepasse } = req.body;

  try {
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(400).json({ message: 'Utilisateur introuvable' });

    const passwordMatch = await bcrypt.compare(motdepasse, user.motdepasse);
    if (!passwordMatch) return res.status(401).json({ message: 'Mot de passe incorrect' });

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.status(200).json({
      message: 'Connexion réussie',
      token,
      user: {
        id: user.id,
        nom: user.nom,
        prénom: user.prénom,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};
