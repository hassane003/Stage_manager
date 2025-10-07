const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Stage = require('./Stage');
const Etudiant = require('./Etudiant');
const Entreprise = require('./Entreprise');

const Candidature = sequelize.define('Candidature', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  stageId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Stage,
      key: 'id'
    }
  },
  etudiantId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Etudiant,
      key: 'id'
    }
  },
  entrepriseId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Entreprise,
      key: 'id'
    }
  },
  datePostulation: {
    type: DataTypes.DATEONLY,
    defaultValue: DataTypes.NOW
  },
  status: {
    type: DataTypes.ENUM('en attente', 'validé', 'refusé'),
    defaultValue: 'en attente'
  },
  commentaireEntreprise: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'candidatures',
  timestamps: false
});

module.exports = Candidature;
