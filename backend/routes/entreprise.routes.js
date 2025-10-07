const express = require('express');
const router = express.Router();
const { verifyToken, requireRole } = require('../middlewares/auth');
const Candidature = require('../models/Candidature');
const Stage = require('../models/Stage');
const Etudiant = require('../models/Etudiant');
const Entreprise = require('../models/Entreprise');

// ✅ Route GET : liste des candidatures liées à l'entreprise connectée
router.get('/candidatures', verifyToken, requireRole('entreprise'), async (req, res) => {
  try {
    const entreprise = await Entreprise.findOne({ where: { userId: req.user.id } });

    if (!entreprise) {
      return res.status(404).json({ message: "Entreprise non trouvée pour cet utilisateur" });
    }

    const candidatures = await Candidature.findAll({
      where: { entrepriseId: entreprise.id },
      include: [
        { model: Stage, as: 'stage' },
        { model: Etudiant, as: 'etudiant' },
        { model: Entreprise, as: 'entreprise' }
      ]
    });

    res.status(200).json({ candidatures });

  } catch (err) {
    console.error('❌ Erreur récupération candidatures :', err.stack);
    res.status(500).json({ message: 'Erreur lors de la récupération des candidatures' });
  }
});

// ✅ Route PUT : mise à jour d’une candidature (statut/commentaire)
router.put('/candidatures/:id', verifyToken, requireRole('entreprise'), async (req, res) => {
  const { id } = req.params;
  const { status, commentaireEntreprise } = req.body;

  try {
    const candidature = await Candidature.findByPk(id);

    if (!candidature) {
      return res.status(404).json({ message: 'Candidature introuvable' });
    }

    const entreprise = await Entreprise.findOne({ where: { userId: req.user.id } });

    console.log("🧠 user.id =", req.user.id);
    console.log("🏢 entreprise.id =", entreprise?.id);
    console.log("📄 candidature.entrepriseId =", candidature.entrepriseId);

    if (!entreprise || parseInt(candidature.entrepriseId) !== parseInt(entreprise.id)) {
      return res.status(403).json({ message: 'Accès interdit à cette candidature' });
    }

    candidature.status = status || candidature.status;
    candidature.commentaireEntreprise = commentaireEntreprise || candidature.commentaireEntreprise;
    await candidature.save();

    res.status(200).json({ message: 'Candidature mise à jour', candidature });

  } catch (err) {
    console.error('❌ Erreur MAJ CANDIDATURE :', err);
    res.status(500).json({ message: 'Erreur lors de la mise à jour de la candidature' });
  }
});

module.exports = router;
