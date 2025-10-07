const Candidature = require('./Candidature');
const Etudiant = require('./Etudiant');
const Stage = require('./Stage');
const Entreprise = require('./Entreprise');
const User = require('./User');

// User ↔ Entreprise
Entreprise.belongsTo(User, { foreignKey: 'userId' });
User.hasOne(Entreprise, { foreignKey: 'userId' });

// Entreprise ↔ Candidature
Entreprise.hasMany(Candidature, { foreignKey: 'entrepriseId' });
Candidature.belongsTo(Entreprise, { foreignKey: 'entrepriseId', as: 'entreprise' });

// Etudiant ↔ Candidature
Etudiant.hasMany(Candidature, { foreignKey: 'etudiantId' });
Candidature.belongsTo(Etudiant, { foreignKey: 'etudiantId', as: 'etudiant' });

// Stage ↔ Candidature
Stage.hasOne(Candidature, { foreignKey: 'stageId' });
Candidature.belongsTo(Stage, { foreignKey: 'stageId', as: 'stage' });
