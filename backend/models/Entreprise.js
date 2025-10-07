const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const Entreprise = sequelize.define('Entreprise', {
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
  nom: {
    type: DataTypes.STRING,
    allowNull: false
  },
  secteur: {
    type: DataTypes.STRING
  },
  adresse: {
    type: DataTypes.STRING
  },
  siteWeb: {
    type: DataTypes.STRING
  },
  description: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'entreprises',
  timestamps: false
});

Entreprise.belongsTo(User, { foreignKey: 'userId' });
User.hasOne(Entreprise, { foreignKey: 'userId' });

module.exports = Entreprise;
