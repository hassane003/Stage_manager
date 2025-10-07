 
// src/pages/Admin/GestionUtilisateurs.js
import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import './Admin.css';

const GestionUtilisateurs = () => {
  const [utilisateurs, setUtilisateurs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [actionLoading, setActionLoading] = useState({});

  useEffect(() => {
    fetchUtilisateurs();
  }, []);

  const fetchUtilisateurs = async () => {
    try {
      const response = await api.get('/admin/utilisateurs');
      setUtilisateurs(response.data.utilisateurs || []);
    } catch (err) {
      setError('Erreur lors de la récupération des utilisateurs');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleUserStatus = async (userId, currentStatus) => {
    setActionLoading(prev => ({ ...prev, [userId]: true }));
    
    try {
      const response = await api.patch(`/admin/utilisateurs/${userId}/activer`);
      
      // Mettre à jour l'utilisateur dans la liste
      setUtilisateurs(utilisateurs.map(user => 
        user.id === userId 
          ? { ...user, actif: !currentStatus }
          : user
      ));
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la modification');
    } finally {
      setActionLoading(prev => ({ ...prev, [userId]: false }));
    }
  };

  const filteredUtilisateurs = utilisateurs.filter(user => {
    if (filter === 'all') return true;
    if (filter === 'actifs') return user.actif;
    if (filter === 'inactifs') return !user.actif;
    return user.role === filter;
  });

  const getRoleColor = (role) => {
    const colors = {
      etudiant: 'role-student',
      entreprise: 'role-company',
      admin: 'role-admin'
    };
    return colors[role] || '';
  };

  const getRoleIcon = (role) => {
    const icons = {
      etudiant: '👨‍🎓',
      entreprise: '🏢',
      admin: '⚙️'
    };
    return icons[role] || '👤';
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Gestion des Utilisateurs</h1>
        <div className="header-stats">
          {utilisateurs.length} utilisateur(s) au total
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="filters">
        <h3>Filtrer les utilisateurs :</h3>
        <div className="filter-buttons">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            Tous ({utilisateurs.length})
          </button>
          <button 
            className={`filter-btn ${filter === 'actifs' ? 'active' : ''}`}
            onClick={() => setFilter('actifs')}
          >
            Actifs ({utilisateurs.filter(u => u.actif).length})
          </button>
          <button 
            className={`filter-btn ${filter === 'inactifs' ? 'active' : ''}`}
            onClick={() => setFilter('inactifs')}
          >
            Inactifs ({utilisateurs.filter(u => !u.actif).length})
          </button>
          <button 
            className={`filter-btn ${filter === 'etudiant' ? 'active' : ''}`}
            onClick={() => setFilter('etudiant')}
          >
            Étudiants ({utilisateurs.filter(u => u.role === 'etudiant').length})
          </button>
          <button 
            className={`filter-btn ${filter === 'entreprise' ? 'active' : ''}`}
            onClick={() => setFilter('entreprise')}
          >
            Entreprises ({utilisateurs.filter(u => u.role === 'entreprise').length})
          </button>
          <button 
            className={`filter-btn ${filter === 'admin' ? 'active' : ''}`}
            onClick={() => setFilter('admin')}
          >
            Admins ({utilisateurs.filter(u => u.role === 'admin').length})
          </button>
        </div>
      </div>

      {filteredUtilisateurs.length === 0 ? (
        <div className="empty-state">
          <h3>Aucun utilisateur trouvé</h3>
          <p>Aucun utilisateur ne correspond aux critères sélectionnés.</p>
        </div>
      ) : (
        <div className="users-table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>Utilisateur</th>
                <th>Email</th>
                <th>Rôle</th>
                <th>Date d'inscription</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUtilisateurs.map((user) => (
                <tr key={user.id} className={!user.actif ? 'user-inactive' : ''}>
                  <td>
                    <div className="user-info">
                      <div className="user-avatar">
                        {getRoleIcon(user.role)}
                      </div>
                      <div className="user-details">
                        <strong>{user.prenom} {user.nom}</strong>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="user-email">{user.email}</span>
                  </td>
                  <td>
                    <span className={`role-badge ${getRoleColor(user.role)}`}>
                      {user.role}
                    </span>
                  </td>
                  <td>
                    <span className="date-text">
                      {new Date(user.dateInscription).toLocaleDateString('fr-FR')}
                    </span>
                  </td>
                  <td>
                    <span className={`status-indicator ${user.actif ? 'active' : 'inactive'}`}>
                      {user.actif ? '✅ Actif' : '❌ Inactif'}
                    </span>
                  </td>
                  <td>
                    <div className="user-actions">
                      <button
                        className={`btn btn-sm ${user.actif ? 'btn-warning' : 'btn-success'}`}
                        onClick={() => toggleUserStatus(user.id, user.actif)}
                        disabled={actionLoading[user.id]}
                      >
                        {actionLoading[user.id] ? (
                          'Traitement...'
                        ) : user.actif ? (
                          '🚫 Désactiver'
                        ) : (
                          '✅ Activer'
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="users-summary">
        <div className="summary-card">
          <h3>Résumé</h3>
          <div className="summary-stats">
            <div className="summary-item">
              <span className="summary-label">Total utilisateurs :</span>
              <span className="summary-value">{utilisateurs.length}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Comptes actifs :</span>
              <span className="summary-value success">
                {utilisateurs.filter(u => u.actif).length}
              </span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Comptes inactifs :</span>
              <span className="summary-value warning">
                {utilisateurs.filter(u => !u.actif).length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GestionUtilisateurs;