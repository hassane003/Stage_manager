import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const StagesDisponibles = () => {
  const [stages, setStages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStages();
  }, []);

  const fetchStages = async () => {
    try {
      const response = await api.get('/etudiant/stages');
      setStages(response.data.stages || []);
    } catch (err) {
      console.error('Erreur:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Chargement...</div>;

  return (
    <div className="page-container">
      <h1>Stages Disponibles</h1>
      {stages.length === 0 ? (
        <div className="empty-state">
          <h3>Aucun stage disponible</h3>
          <p>Il n'y a actuellement aucun stage disponible.</p>
        </div>
      ) : (
        <div className="stages-list">
          {stages.map(stage => (
            <div key={stage.id} className="stage-card">
              <h3>{stage.titre}</h3>
              <p><strong>Entreprise:</strong> {stage.entreprise?.nom}</p>
              <p><strong>Description:</strong> {stage.description}</p>
              <p><strong>Période:</strong> {stage.dateDebut} - {stage.dateFin}</p>
              <button className="btn btn-primary">
                Postuler
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StagesDisponibles;