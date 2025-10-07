// src/pages/Entreprise/EntrepriseDashboard.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../services/api';
import StatusBadge from '../../components/StatusBadge';
import LoadingSpinner from '../../components/LoadingSpinner';
import './Entreprise.css';

const EntrepriseDashboard = () => {
  const { user } = useAuth();
  const [candidatures, setCandidatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCandidatures();
  }, []);

  const fetchCandidatures = async () => {
    try {
      const response = await api.get('/entreprise/candidatures');
      setCandidatures(response.data.candidatures || []);
    } catch (err) {
      setError('Erreur lors de la récupération des candidatures');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Tableau de bord - Entreprise</h1>
        <p>Bienvenue, {user.prenom} {user.nom}</p>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-info">
            <h3>{candidatures.length}</h3>
            <p>Candidatures reçues</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div className="stat-info">
            <h3>{candidatures.filter(c => c.status === 'en_attente').length}</h3>
            <p>En attente de traitement</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <h3>{candidatures.filter(c => c.status === 'valide').length}</h3>
            <p>Candidatures acceptées</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">❌</div>
          <div className="stat-info">
            <h3>{candidatures.filter(c => c.status === 'refuse').length}</h3>
            <p>Candidatures refusées</p>
          </div>
        </div>
      </div>

      <div className="dashboard-actions">
        <Link to="/entreprise/candidatures" className="action-button primary">
          📋 Gérer les candidatures
        </Link>
        <Link to="/entreprise/creer-stage" className="action-button secondary">
          ➕ Créer un stage
        </Link>
        <Link to="/entreprise/mes-offres" className="action-button secondary">
          📄 Voir mes offres
        </Link>
      </div>

      <div className="recent-applications">
        <h2>Candidatures récentes</h2>
        {error && <div className="error-message">{error}</div>}
        
        {candidatures.length === 0 ? (
          <div className="empty-state">
            <h3>Aucune candidature reçue</h3>
            <p>Les candidatures des étudiants apparaîtront ici.</p>
            <Link to="/entreprise/creer-stage" className="action-button primary">
              Créer une offre de stage
            </Link>
          </div>
        ) : (
          <div className="applications-grid">
            {candidatures.slice(0, 3).map((candidature) => (
              <div key={candidature.id} className="application-card">
                <div className="card-header">
                  <div>
                    <h3>{candidature.stage?.titre || 'Stage'}</h3>
                    <p className="student-name">
                      {candidature.etudiant?.nom} {candidature.etudiant?.prenom}
                    </p>
                  </div>
                  <StatusBadge status={candidature.status} />
                </div>
                
                <div className="card-content">
                  <div className="candidature-info">
                    <p><strong>Date de candidature:</strong> {
                      new Date(candidature.datePostulation).toLocaleDateString('fr-FR')
                    }</p>
                    
                    {candidature.stage?.dateDébut && (
                      <p><strong>Début du stage:</strong> {
                        new Date(candidature.stage.dateDébut).toLocaleDateString('fr-FR')
                      }</p>
                    )}
                    
                    {candidature.stage?.description && (
                      <div className="stage-description">
                        <strong>Description:</strong>
                        <p>{candidature.stage.description.substring(0, 100)}...</p>
                      </div>
                    )}
                  </div>
                  
                  {candidature.status === 'en_attente' && (
                    <div className="quick-actions">
                      <Link 
                        to={`/entreprise/candidatures?id=${candidature.id}`}
                        className="btn btn-primary btn-sm"
                      >
                        Traiter
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
        
        {candidatures.length > 3 && (
          <div className="see-more">
            <Link to="/entreprise/candidatures" className="action-button secondary">
              Voir toutes les candidatures ({candidatures.length})
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default EntrepriseDashboard;