 
// src/pages/Admin/AdminDashboard.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import './Admin.css';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStatistiques();
  }, []);

  const fetchStatistiques = async () => {
    try {
      const response = await api.get('/admin/statistiques');
      setStats(response.data);
    } catch (err) {
      setError('Erreur lors de la récupération des statistiques');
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
        <h1>Tableau de bord - Administration</h1>
        <p>Bienvenue, {user.prenom} {user.nom}</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="admin-stats-grid">
        <div className="stat-card users">
          <div className="stat-icon">👥</div>
          <div className="stat-info">
            <h3>{stats.nbUtilisateurs || 0}</h3>
            <p>Utilisateurs totaux</p>
            <div className="stat-details">
              <span>✅ {stats.nbUtilisateursActifs || 0} actifs</span>
              <span>❌ {stats.nbUtilisateursInactifs || 0} inactifs</span>
            </div>
          </div>
        </div>
        
        <div className="stat-card students">
          <div className="stat-icon">👨‍🎓</div>
          <div className="stat-info">
            <h3>{stats.nbEtudiants || 0}</h3>
            <p>Étudiants inscrits</p>
          </div>
        </div>
        
        <div className="stat-card companies">
          <div className="stat-icon">🏢</div>
          <div className="stat-info">
            <h3>{stats.nbEntreprises || 0}</h3>
            <p>Entreprises partenaires</p>
          </div>
        </div>
        
        <div className="stat-card admins">
          <div className="stat-icon">⚙️</div>
          <div className="stat-info">
            <h3>{stats.nbAdmins || 0}</h3>
            <p>Administrateurs</p>
          </div>
        </div>
        
        <div className="stat-card stages">
          <div className="stat-icon">📝</div>
          <div className="stat-info">
            <h3>{stats.nbStages || 0}</h3>
            <p>Offres de stage</p>
          </div>
        </div>
        
        <div className="stat-card applications">
          <div className="stat-icon">📋</div>
          <div className="stat-info">
            <h3>{stats.nbCandidatures || 0}</h3>
            <p>Candidatures soumises</p>
          </div>
        </div>
      </div>

      <div className="admin-actions">
        <Link to="/admin/utilisateurs" className="admin-action-card">
          <div className="action-icon">👥</div>
          <div className="action-info">
            <h3>Gestion des Utilisateurs</h3>
            <p>Gérer les comptes étudiants et entreprises</p>
          </div>
          <div className="action-arrow">→</div>
        </Link>
        
        <Link to="/admin/statistiques" className="admin-action-card">
          <div className="action-icon">📊</div>
          <div className="action-info">
            <h3>Statistiques Détaillées</h3>
            <p>Analyser les données de la plateforme</p>
          </div>
          <div className="action-arrow">→</div>
        </Link>
      </div>

      <div className="recent-activity">
        <h2>Activité récente</h2>
        <div className="activity-summary">
          <div className="activity-item">
            <div className="activity-icon">📈</div>
            <div className="activity-text">
              <strong>Taux d'activité élevé</strong>
              <p>{((stats.nbUtilisateursActifs / stats.nbUtilisateurs) * 100 || 0).toFixed(1)}% des utilisateurs sont actifs</p>
            </div>
          </div>
          
          <div className="activity-item">
            <div className="activity-icon">🎯</div>
            <div className="activity-text">
              <strong>Ratio Candidatures/Stages</strong>
              <p>{stats.nbStages > 0 ? (stats.nbCandidatures / stats.nbStages).toFixed(1) : 0} candidatures par offre en moyenne</p>
            </div>
          </div>
          
          <div className="activity-item">
            <div className="activity-icon">🏆</div>
            <div className="activity-text">
              <strong>Écosystème en croissance</strong>
              <p>{stats.nbEntreprises} entreprises collaborent avec {stats.nbEtudiants} étudiants</p>
            </div>
          </div>
        </div>
      </div>

      <div className="admin-alerts">
        <h2>Alertes et notifications</h2>
        <div className="alerts-container">
          {stats.nbUtilisateursInactifs > 0 && (
            <div className="alert warning">
              <div className="alert-icon">⚠️</div>
              <div className="alert-content">
                <strong>Utilisateurs inactifs détectés</strong>
                <p>{stats.nbUtilisateursInactifs} compte(s) nécessite(nt) votre attention</p>
              </div>
              <Link to="/admin/utilisateurs" className="alert-action">
                Gérer →
              </Link>
            </div>
          )}
          
          {(stats.nbCandidatures || 0) === 0 && (
            <div className="alert info">
              <div className="alert-icon">ℹ️</div>
              <div className="alert-content">
                <strong>Aucune candidature</strong>
                <p>La plateforme attend ses premières candidatures</p>
              </div>
            </div>
          )}
          
          {stats.nbUtilisateurs > 0 && (
            <div className="alert success">
              <div className="alert-icon">✅</div>
              <div className="alert-content">
                <strong>Plateforme opérationnelle</strong>
                <p>Tous les systèmes fonctionnent correctement</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;