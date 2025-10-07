// src/pages/Etudiant/DemandeStage.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import { formatDate } from '../../utils/formatters';
import './Etudiant.css';

const DemandeStage = () => {
  const [stages, setStages] = useState([]);
  const [selectedStage, setSelectedStage] = useState(null);
  const [form, setForm] = useState({
    lettreMotivation: '',
    competences: '',
    experience: '',
    disponibilite: '',
    commentaire: ''
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [step, setStep] = useState(1); // 1: Sélection stage, 2: Formulaire candidature
  
  const navigate = useNavigate();

  useEffect(() => {
    fetchStagesDisponibles();
  }, []);

  const fetchStagesDisponibles = async () => {
    try {
      const response = await api.get('/etudiant/stages-disponibles');
      setStages(response.data.stages || []);
    } catch (err) {
      setError('Erreur lors de la récupération des stages disponibles');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStageSelection = (stage) => {
    setSelectedStage(stage);
    setStep(2);
  };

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
    setSubmitting(true);

    try {
      const candidatureData = {
        stageId: selectedStage.id,
        entrepriseId: selectedStage.entrepriseId,
        lettreMotivation: form.lettreMotivation,
        competences: form.competences,
        experience: form.experience,
        disponibilite: form.disponibilite,
        commentaire: form.commentaire
      };

      await api.post('/etudiant/demande-stage', candidatureData);
      
      setSuccess('Candidature envoyée avec succès !');
      setTimeout(() => {
        navigate('/etudiant/mes-demandes');
      }, 2000);

    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de l\'envoi de la candidature');
    } finally {
      setSubmitting(false);
    }
  };

  const resetSelection = () => {
    setSelectedStage(null);
    setStep(1);
    setForm({
      lettreMotivation: '',
      competences: '',
      experience: '',
      disponibilite: '',
      commentaire: ''
    });
  };

  if (loading) {
    return <LoadingSpinner message="Chargement des stages disponibles..." />;
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Nouvelle Demande de Stage</h1>
        {step === 1 ? (
          <p></p>
        ) : (
          <p>Complétez votre candidature pour le stage sélectionné</p>
        )}
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      {/* Étape 1: Sélection du stage */}
      {step === 1 && (
        <div className="stages-selection">
          {stages.length === 0 ? (
            <div className="empty-state">
              <h3>Aucun stage disponible</h3>
              <p>Il n'y a actuellement aucun stage disponible. Revenez plus tard !</p>
              <button 
                className="btn btn-secondary"
                onClick={() => navigate('/etudiant/dashboard')}
              >
                Retour au dashboard
              </button>
            </div>
          ) : (
            <div className="stages-grid">
              {stages.map((stage) => (
                <div key={stage.id} className="stage-card">
                  <div className="stage-header">
                    <h3>{stage.titre}</h3>
                    <div className="entreprise-info">
                      <span className="entreprise-name">{stage.entreprise?.nom}</span>
                      <span className="entreprise-secteur">{stage.entreprise?.secteur}</span>
                    </div>
                  </div>
                  
                  <div className="stage-content">
                    <div className="stage-dates">
                      <span><strong>📅 Période:</strong></span>
                      <span>
                        {formatDate(stage.dateDebut)} - {formatDate(stage.dateFin)}
                      </span>
                    </div>
                    
                    <div className="stage-description">
                      <p>{stage.description}</p>
                    </div>
                    
                    {stage.lieu && (
                      <div className="stage-lieu">
                        <span><strong>📍 Lieu:</strong> {stage.lieu}</span>
                      </div>
                    )}
                    
                    {stage.competencesRequises && (
                      <div className="stage-competences">
                        <strong>🎯 Compétences requises:</strong>
                        <p>{stage.competencesRequises}</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="stage-actions">
                    <button
                      className="btn btn-primary"
                      onClick={() => handleStageSelection(stage)}
                    >
                      Postuler à ce stage
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Étape 2: Formulaire de candidature */}
      {step === 2 && selectedStage && (
        <div className="candidature-form-container">
          {/* Récapitulatif du stage sélectionné */}
          <div className="selected-stage-summary">
            <h3>Stage sélectionné</h3>
            <div className="summary-content">
              <h4>{selectedStage.titre}</h4>
              <p><strong>Entreprise:</strong> {selectedStage.entreprise?.nom}</p>
              <p><strong>Période:</strong> {formatDate(selectedStage.dateDebut)} - {formatDate(selectedStage.dateFin)}</p>
              <button 
                className="btn btn-secondary btn-sm"
                onClick={resetSelection}
              >
                Changer de stage
              </button>
            </div>
          </div>

          {/* Formulaire de candidature */}
          <div className="form-container">
            <form onSubmit={handleSubmit} className="candidature-form">
              <div className="form-section">
                <h3>Votre candidature</h3>
                
                <div className="form-group">
                  <label htmlFor="lettreMotivation">Lettre de motivation *</label>
                  <textarea
                    id="lettreMotivation"
                    name="lettreMotivation"
                    value={form.lettreMotivation}
                    onChange={handleChange}
                    placeholder="Expliquez pourquoi ce stage vous intéresse et ce que vous pouvez apporter à l'entreprise..."
                    rows="6"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="competences">Compétences et qualifications</label>
                  <textarea
                    id="competences"
                    name="competences"
                    value={form.competences}
                    onChange={handleChange}
                    placeholder="Listez vos compétences techniques, logiciels maîtrisés, langues, etc..."
                    rows="3"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="experience">Expérience pertinente</label>
                  <textarea
                    id="experience"
                    name="experience"
                    value={form.experience}
                    onChange={handleChange}
                    placeholder="Décrivez vos expériences professionnelles, projets étudiants, stages précédents..."
                    rows="3"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="disponibilite">Disponibilité</label>
                  <textarea
                    id="disponibilite"
                    name="disponibilite"
                    value={form.disponibilite}
                    onChange={handleChange}
                    placeholder="Précisez vos disponibilités, contraintes horaires, possibilité de télétravail..."
                    rows="2"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="commentaire">Message complémentaire (optionnel)</label>
                  <textarea
                    id="commentaire"
                    name="commentaire"
                    value={form.commentaire}
                    onChange={handleChange}
                    placeholder="Ajoutez toute information que vous jugez utile..."
                    rows="2"
                  />
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={resetSelection}
                >
                  Retour à la sélection
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submitting}
                >
                  {submitting ? 'Envoi en cours...' : 'Envoyer ma candidature'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DemandeStage;