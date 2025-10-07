// backend/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');

require('./models/associations');


const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json()); // Pour parser le body JSON

const authRoutes = require('./routes/auth.routes');
app.use('/api/auth', authRoutes);
const etudiantRoutes = require('./routes/etudiant.routes');
app.use('/api/etudiant', etudiantRoutes);
const entrepriseRoutes = require('./routes/entreprise.routes');
app.use('/api/entreprise', entrepriseRoutes);



// Test de route de base
app.get('/', (req, res) => {
  res.send('API Stage Manager opérationnelle.');
});

// Connexion à la base + lancement du serveur
sequelize.authenticate()
  .then(() => {
    console.log('Connexion à la base de données réussie.');
    return sequelize.sync(); // synchronisation des modèles plus tard
  })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Serveur démarré sur http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Erreur de connexion à la base de données :', err);
  });
const Entreprise = require('./models/Entreprise');
const Stage = require('./models/Stage');
const User = require('./models/User');
const Candidature = require('./models/Candidature');
const Tuteur = require('./models/Tuteur');
const Etudiant = require('./models/Etudiant');