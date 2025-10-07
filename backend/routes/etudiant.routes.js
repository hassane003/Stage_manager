const express = require('express');
const router = express.Router();
const { verifyToken, requireRole } = require('../middlewares/auth');
const Candidature = require('../models/Candidature');
const Etudiant = require('../models/Etudiant');
const Stage = require('../models/Stage');

// POST /api/etudiant/demande-stage
router.post('/demande-stage', verifyToken, requireRole('etudiant'), async (req, res) => {
  const { stageId, entrepriseId, commentaireEntreprise } = req.body;

  try {
    // 1. Trouver l'étudiant connecté via le userId du token
    const etudiant = await Etudiant.findOne({ where: { userId: req.user.id } });
    if (!etudiant) return res.status(404).json({ message: "Étudiant non trouvé" });

    // 2. Vérifier que le stage existe
    const stage = await Stage.findByPk(stageId);
    if (!stage) return res.status(404).json({ message: "Stage non trouvé" });

    // 3. Créer la candidature
    const candidature = await Candidature.create({
      stageId,
      etudiantId: etudiant.id,
      entrepriseId,
      commentaireEntreprise
    });

    res.status(201).json({ message: "Candidature enregistrée", candidature });

  } catch (err) {
    console.error("❌ Erreur DEMANDE STAGE :", err);
    res.status(500).json({ message: "Erreur lors de la demande de stage" });
  }
});

module.exports = router;
