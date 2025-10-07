 
// src/pages/Admin/Statistiques.js
import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import './Admin.css';

const Statistiques = () => {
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

  const calculatePercentage = (value, total) => {
    if (!total || total === 0) return 0;
    return ((value / total) * 100).toFixed(1);
  };

  const getHealthScore = () => {
    const activeUserRate = calculatePercentage(stats.nbUtilisateursActifs, stats.nbUtilisateurs);
    const applicationRate = stats.nbStages > 0 ? (stats.nbCandidatures / stats.nbStages) : 0;
    
    let score = 0;
    if (activeUserRate >= 80) score += 30;
    else if (activeUserRate >= 60) score += 20;
    else if (activeUserRate >= 40) score += 10;
    
    if (applicationRate >= 2) score += 30;
    else if (applicationRate >= 1) score += 20;
    else if (applicationRate >= 0.5) score += 10;
    
    if (stats.nbUtilisateurs >= 50) score += 25;
    else if (stats.nbUtilisateurs >= 20) score += 15;
    else if (stats.nbUtilisateurs >= 10) score += 10;
    
    if (stats.nbStages >= 10) score += 15;
    else if (stats.nbStages >= 5) score += 10;
    else if (stats.nbStages >= 1) score += 5;
    
    return Math.min(score, 100);
  };

  const getHealthStatus = (score) => {
    if (score >= 80) return { label: 'Excellent', color: 'success', icon: '🟢' };
    if (score >= 60) return { label: 'Bon', color: 'success', icon: '🟡' };
    if (score >= 40) return { label: 'Moyen', color: 'warning', icon: '🟠' };
    return { label: 'À améliorer', color: 'error', icon: '🔴' };
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  const healthScore = getHealthScore();
  const healthStatus = getHealthStatus(healthScore);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Statistiques Détaillées</h1>
        <p>Analyse complète de la plateforme Stage Manager</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      {/* Score de santé global */}
      <div className="health-score-section">
        <div className="health-score-card">
          <div className="health-header">
            <h2>Score de Santé de la Plateforme</h2>
            <div className={`health-indicator ${healthStatus.color}`}>
              {healthStatus.icon} {healthStatus.label}
            </div>
          </div>
          <div className="health-score">
            <div className="score-circle">
              <svg width="120" height="120" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="12"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="var(--primary-color)"
                  strokeWidth="12"
                  strokeDasharray={`${(healthScore / 100) * 339.29} 339.29`}
                  strokeDashoffset="0"
                  transform="rotate(-90 60 60)"
                />
              </svg>
              <div className="score-text">
                <span className="score-number">{healthScore}</span>
                <span className="score-label">/ 100</span>
              </div>
            </div>
            <div className="score-factors">
              <div className="factor">
                <span>👥 Taux d'utilisateurs actifs</span>
                <span>{calculatePercentage(stats.nbUtilisateursActifs, stats.nbUtilisateurs)}%</span>
              </div>
              <div className="factor">
                <span>📊 Ratio candidatures/stages</span>
                <span>{stats.nbStages > 0 ? (stats.nbCandidatures / stats.nbStages).toFixed(1) : 0}</span>
              </div>
              <div className="factor">
                <span>📈 Nombre total d'utilisateurs</span>
                <span>{stats.nbUtilisateurs}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Statistiques détaillées */}
      <div className="detailed-stats">
        <div className="stats-section">
          <h3>👥 Utilisateurs</h3>
          <div className="stats-grid">
            <div className="stat-detail">
              <div className="stat-value">{stats.nbUtilisateurs || 0}</div>
              <div className="stat-label">Total utilisateurs</div>
            </div>
            <div className="stat-detail">
              <div className="stat-value success">{stats.nbUtilisateursActifs || 0}</div>
              <div className="stat-label">Comptes actifs</div>
              <div className="stat-percentage">
                {calculatePercentage(stats.nbUtilisateursActifs, stats.nbUtilisateurs)}%
              </div>
            </div>
            <div className="stat-detail">
              <div className="stat-value warning">{stats.nbUtilisateursInactifs || 0}</div>
              <div className="stat-label">Comptes inactifs</div>
              <div className="stat-percentage">
                {calculatePercentage(stats.nbUtilisateursInactifs, stats.nbUtilisateurs)}%
              </div>
            </div>
          </div>
        </div>

        <div className="stats-section">
          <h3>📚 Répartition par rôle</h3>
          <div className="stats-grid">
            <div className="stat-detail">
              <div className="stat-value">{stats.nbEtudiants || 0}</div>
              <div className="stat-label">👨‍🎓 Étudiants</div>
              <div className="stat-percentage">
                {calculatePercentage(stats.nbEtudiants, stats.nbUtilisateurs)}%
              </div>
            </div>
            <div className="stat-detail">
              <div className="stat-value">{stats.nbEntreprises || 0}</div>
              <div className="stat-label">🏢 Entreprises</div>
              <div className="stat-percentage">
                {calculatePercentage(stats.nbEntreprises, stats.nbUtilisateurs)}%
              </div>
            </div>
            <div className="stat-detail">
              <div className="stat-value">{stats.nbAdmins || 0}</div>
              <div className="stat-label">⚙️ Administrateurs</div>
              <div className="stat-percentage">
                {calculatePercentage(stats.nbAdmins, stats.nbUtilisateurs)}%
              </div>
            </div>
          </div>
        </div>

        <div className="stats-section">
          <h3>📝 Activité de la plateforme</h3>
          <div className="stats-grid">
            <div className="stat-detail">
              <div className="stat-value">{stats.nbStages || 0}</div>
              <div className="stat-label">Offres de stage</div>
            </div>
            <div className="stat-detail">
              <div className="stat-value">{stats.nbCandidatures || 0}</div>
              <div className="stat-label">Candidatures soumises</div>
            </div>
            <div className="stat-detail">
              <div className="stat-value">
                {stats.nbStages > 0 ? (stats.nbCandidatures / stats.nbStages).toFixed(1) : 0}
              </div>
              <div className="stat-label">Candidatures par stage</div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommandations */}
      <div className="recommendations">
        <h3>💡 Recommandations</h3>
        <div className="recommendations-list">
          {stats.nbUtilisateursInactifs > 0 && (
            <div className="recommendation warning">
              <div className="rec-icon">⚠️</div>
              <div className="rec-content">
                <strong>Comptes inactifs détectés</strong>
                <p>
                  {stats.nbUtilisateursInactifs} compte(s) inactif(s). 
                  Considérez l'envoi d'emails de réactivation ou la suppression des comptes obsolètes.
                </p>
              </div>
            </div>
          )}
          
          {stats.nbStages === 0 && (
            <div className="recommendation info">
              <div className="rec-icon">📝</div>
              <div className="rec-content">
                <strong>Aucune offre de stage</strong>
                <p>
                  Encouragez les entreprises à publier leurs premières offres de stage 
                  pour dynamiser la plateforme.
                </p>
              </div>
            </div>
          )}
          
          {stats.nbCandidatures === 0 && stats.nbStages > 0 && (
            <div className="recommendation info">
              <div className="rec-icon">📋</div>
              <div className="rec-content">
                <strong>Faible taux de candidatures</strong>
                <p>
                  Malgré {stats.nbStages} offre(s) disponible(s), aucune candidature n'a été soumise. 
                  Vérifiez la visibilité des offres.
                </p>
              </div>
            </div>
          )}
          
          {healthScore >= 80 && (
            <div className="recommendation success">
              <div className="rec-icon">🎉</div>
              <div className="rec-content">
                <strong>Excellente performance !</strong>
                <p>
                  La plateforme fonctionne très bien. Continuez à surveiller les métriques 
                  et à encourager l'engagement des utilisateurs.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Statistiques;