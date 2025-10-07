const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = require('./User');
const Entreprise = require('./Entreprise');

const Tuteur = sequelize.define('Tuteur', {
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
  entrepriseId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Entreprise,
      key: 'id'
    }
  },
  fonction: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  tableName: 'tuteurs',
  timestamps: false
});

// Associations
Tuteur.belongsTo(User, { foreignKey: 'userId' });
User.hasOne(Tuteur, { foreignKey: 'userId' });

Tuteur.belongsTo(Entreprise, { foreignKey: 'entrepriseId' });
Entreprise.hasMany(Tuteur, { foreignKey: 'entrepriseId' });

module.exports = Tuteur;
