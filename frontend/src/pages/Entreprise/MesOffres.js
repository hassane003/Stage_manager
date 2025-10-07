// src/pages/Entreprise/MesOffres.js
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import './Entreprise.css';

const MesOffres = () => {
  const [stages, setStages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchStages();
  }, []);

  const fetchStages = async () => {
    try {
      const res = await api.get('/entreprise/mes-stages');
      setStages(res.data.stages || []);
    } catch (err) {
      setError('Erreur lors du chargement des offres.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer cette offre de stage ?')) return;

    try {
      await api.delete(`/entreprise/stages/${id}`);
      setStages(stages.filter(stage => stage.id !== id));
    } catch (err) {
      alert("Erreur lors de la suppression.");
      console.error(err);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Mes Offres de Stage</h1>
        <p>Liste de tous les stages publiés par votre entreprise.</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      {stages.length === 0 ? (
        <div className="empty-state">
          <h3>Aucune offre trouvée</h3>
          <Link to="/entreprise/creer-stage" className="action-button primary">
            ➕ Créer une offre
          </Link>
        </div>
      ) : (
        <div className="stage-list">
          {stages.map(stage => (
            <div key={stage.id} className="stage-card">
              <div className="card-header">
                <h3>{stage.titre}</h3>
                <p>{stage.lieu || 'Lieu non défini'} | {stage.typeStage}</p>
              </div>

              <div className="card-body">
                <p><strong>Période :</strong> {new Date(stage.dateDebut).toLocaleDateString()} → {new Date(stage.dateFin).toLocaleDateString()}</p>
                <p><strong>Candidatures :</strong> {stage.candidatures?.length || 0}</p>
              </div>

              <div className="card-actions">
                <button
                  className="btn btn-secondary"
                  onClick={() => navigate(`/entreprise/modifier-stage/${stage.id}`)}
                >
                  ✏️ Modifier
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(stage.id)}
                >
                  ❌ Supprimer
                </button>
                <Link to={`/entreprise/candidatures?stage=${stage.id}`} className="btn btn-primary">
                  📂 Voir candidatures
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MesOffres;
