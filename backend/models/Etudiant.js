const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const Etudiant = sequelize.define('Etudiant', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    }
  },
  niveau: {
    type: DataTypes.STRING,
    allowNull: false
  },
  filière: {
    type: DataTypes.STRING,
    allowNull: false
  },
  cv: {
    type: DataTypes.STRING // peut contenir un chemin vers le fichier
  },
  lettreMotivation: {
    type: DataTypes.STRING // peut contenir un chemin ou un texte court
  }
}, {
  tableName: 'etudiants',
  timestamps: false
});

// Associations
Etudiant.belongsTo(User, { foreignKey: 'userId' });
User.hasOne(Etudiant, { foreignKey: 'userId' });

module.exports = Etudiant;
