// src/pages/Entreprise/CreerStage.js
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api';
import './Entreprise.css';

const CreerStage = () => {
  const [form, setForm] = useState({
    titre: '',
    description: '',
    dateDébut: '',
    dateFin: '',
    lieu: '',
    compétencesRequises: '',
    rémunération: '',
    typeStage: 'temps plein'
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const navigate = useNavigate();
  const { id } = useParams();

  // Chargement des données si modification
useEffect(() => {
  if (id) {
    console.debug("🔍 Tentative de chargement du stage", {
      id,
      endpoint: `/entreprise/stages/${id}`
    });

    api.get(`/entreprise/stages/${id}`)
      .then(res => {
        console.debug("✅ Données de stage reçues :", res.data);

        const stage = res.data.stage;
        if (!stage) {
          console.warn("⚠️ Aucune donnée de stage trouvée dans la réponse :", res.data);
          setError("Données introuvables pour l'offre demandée.");
          return;
        }

        setForm({
          titre: stage.titre || '',
          description: stage.description || '',
          dateDébut: stage.dateDébut?.slice(0, 10) || '',
          dateFin: stage.dateFin?.slice(0, 10) || '',
          lieu: stage.lieu || '',
          compétencesRequises: stage.compétencesRequises || '',
          rémunération: stage.rémunération || '',
          typeStage: stage.typeStage || 'temps plein'
        });
      })
      .catch(err => {
        console.error("❌ Erreur lors du chargement du stage :", {
          message: err?.response?.data?.message,
          status: err?.response?.status,
          url: `/entreprise/stages/${id}`,
          headers: err?.response?.headers,
          error: err
        });

        setError("Impossible de charger les données de l'offre.");
      });
  }
}, [id]);


  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      if (id) {
        await api.put(`/entreprise/stages/${id}`, form);
        setSuccess('Offre de stage modifiée avec succès !');
      } else {
        await api.post('/entreprise/stages', form);
        setSuccess('Offre de stage créée avec succès !');
      }
      setTimeout(() => {
        navigate('/entreprise/mes-offres');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de l\'enregistrement');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>{id ? 'Modifier une Offre de Stage' : 'Créer une Offre de Stage'}</h1>
        <p>{id ? 'Modifiez les informations de votre offre' : 'Publiez votre offre pour attirer les meilleurs candidats'}</p>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <div className="form-container">
        <form onSubmit={handleSubmit} className="stage-form">
          <div className="form-section">
            <h3>Informations générales</h3>

            <div className="form-group">
              <label htmlFor="titre">Titre du stage *</label>
              <input
                type="text"
                id="titre"
                name="titre"
                value={form.titre}
                onChange={handleChange}
                placeholder="Ex: Développeur Frontend React"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Description détaillée *</label>
              <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Décrivez les missions, l'environnement de travail, les objectifs..."
                rows="6"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="lieu">Lieu du stage</label>
                <input
                  type="text"
                  id="lieu"
                  name="lieu"
                  value={form.lieu}
                  onChange={handleChange}
                  placeholder="Ex: Paris, Télétravail, Hybride"
                />
              </div>

              <div className="form-group">
                <label htmlFor="typeStage">Type de stage</label>
                <select
                  id="typeStage"
                  name="typeStage"
                  value={form.typeStage}
                  onChange={handleChange}
                >
                  <option value="temps plein">Temps plein</option>
                  <option value="temps partiel">Temps partiel</option>
                  <option value="stage alterné">Stage alterné</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Période et conditions</h3>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="dateDébut">Date de début *</label>
                <input
                  type="date"
                  id="dateDébut"
                  name="dateDébut"
                  value={form.dateDébut}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="dateFin">Date de fin *</label>
                <input
                  type="date"
                  id="dateFin"
                  name="dateFin"
                  value={form.dateFin}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="rémunération">Rémunération (optionnel)</label>
              <input
                type="text"
                id="rémunération"
                name="rémunération"
                value={form.rémunération}
                onChange={handleChange}
                placeholder="Ex: 600€/mois, Gratification légale, À négocier"
              />
            </div>
          </div>

          <div className="form-section">
            <h3>Profil recherché</h3>

            <div className="form-group">
              <label htmlFor="compétencesRequises">Compétences requises</label>
              <textarea
                id="compétencesRequises"
                name="compétencesRequises"
                value={form.compétencesRequises}
                onChange={handleChange}
                placeholder="Ex: React, JavaScript, HTML/CSS, Git, Esprit d'équipe..."
                rows="4"
              />
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate('/entreprise/mes-offres')}
            >
              Annuler
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? (id ? 'Modification...' : 'Création en cours...') : (id ? 'Enregistrer les modifications' : 'Publier l\'offre')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreerStage;
