// src/pages/Entreprise/CandidaturesEntreprise.js
import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import StatusBadge from '../../components/StatusBadge';
import LoadingSpinner from '../../components/LoadingSpinner';
import './Entreprise.css';

const CandidaturesEntreprise = () => {
  const [candidatures, setCandidatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [filter, setFilter] = useState('all');
  const [selectedCandidature, setSelectedCandidature] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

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

const handleStatusUpdate = async (candidatureId, newStatus, commentaire = '') => {
  setActionLoading(true);
  try {
    const response = await api.put(`/entreprise/candidatures/${candidatureId}`, {
      status: newStatus,
      commentaireEntreprise: commentaire
    });

    // Mettre à jour la candidature dans la liste
    setCandidatures(candidatures.map(c => 
      c.id === candidatureId 
        ? { ...c, status: newStatus, commentaireEntreprise: commentaire }
        : c
    ));

    setSelectedCandidature(null);
    
    // Actualiser la page pour mettre à jour les statistiques
    window.location.reload();
    
  } catch (err) {
    setError(err.response?.data?.message || 'Erreur lors de la mise à jour');
  } finally {
    setActionLoading(false);
  }
};

  const handleQuickAction = async (candidatureItem, action) => {
    const newStatus = action === 'accept' ? 'valide' : 'refuse';
    const defaultComment = action === 'accept'
      ? 'Félicitations ! Votre candidature a été acceptée.'
      : 'Merci pour votre candidature. Malheureusement, nous ne pouvons pas donner suite.';

    await handleStatusUpdate(candidatureItem.id, newStatus, defaultComment);
  };

  const filteredCandidatures = candidatures.filter(candidatureItem => {
    if (filter === 'all') return true;
    return candidatureItem.status === filter;
  });

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Gestion des Candidatures</h1>
        <div className="header-stats">
          {candidatures.filter(c => c.status === 'en_attente').length} candidature(s) en attente
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <div className="filters">
        <h3>Filtrer par statut :</h3>
        <div className="filter-buttons">
          <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>
            Toutes ({candidatures.length})
          </button>
          <button className={`filter-btn ${filter === 'en_attente' ? 'active' : ''}`} onClick={() => setFilter('en_attente')}>
            En attente ({candidatures.filter(c => c.status === 'en_attente').length})
          </button>
          <button className={`filter-btn ${filter === 'valide' ? 'active' : ''}`} onClick={() => setFilter('valide')}>
            Acceptées ({candidatures.filter(c => c.status === 'valide').length})
          </button>
          <button className={`filter-btn ${filter === 'refuse' ? 'active' : ''}`} onClick={() => setFilter('refuse')}>
            Refusées ({candidatures.filter(c => c.status === 'refuse').length})
          </button>
        </div>
      </div>

      {filteredCandidatures.length === 0 ? (
        <div className="empty-state">
          <h3>Aucune candidature trouvée</h3>
          {filter === 'all' ? (
            <p>Aucune candidature reçue pour le moment.</p>
          ) : (
            <p>Aucune candidature avec le statut "{filter}".</p>
          )}
        </div>
      ) : (
        <div className="candidatures-list">
          {filteredCandidatures.map(candidatureItem => (
            <div key={candidatureItem.id} className="candidature-card">
              <div className="card-header">
                <div className="candidature-title">
                  <h3>{candidatureItem.stage?.titre || 'Stage'}</h3>
                  <p className="student-info">
                    👤 {candidatureItem.etudiant?.prenom} {candidatureItem.etudiant?.nom}
                  </p>
                </div>
                <StatusBadge status={candidatureItem.status} />
              </div>

              <div className="card-content">
                <div className="candidature-details">
                  <div className="detail-row">
                    <div className="detail-item">
                      <strong>Date de candidature:</strong>
                      <span>{new Date(candidatureItem.datePostulation).toLocaleDateString('fr-FR')}</span>
                    </div>
                    {candidatureItem.stage?.dateDebut && (
                      <div className="detail-item">
                        <strong>Période du stage:</strong>
                        <span>
                          {new Date(candidatureItem.stage.dateDebut).toLocaleDateString('fr-FR')} - 
                          {candidatureItem.stage.dateFin ? ` ${new Date(candidatureItem.stage.dateFin).toLocaleDateString('fr-FR')}` : ' Non définie'}
                        </span>
                      </div>
                    )}
                  </div>

                  {candidatureItem.stage?.description && (
                    <div className="detail-item">
                      <strong>Description du stage:</strong>
                      <p>{candidatureItem.stage.description}</p>
                    </div>
                  )}

                  {candidatureItem.commentaireEntreprise && (
                    <div className="detail-item">
                      <strong>Votre commentaire:</strong>
                      <p className="comment-text">{candidatureItem.commentaireEntreprise}</p>
                    </div>
                  )}
                </div>

                {/* Updated action buttons section */}
                <div className="card-actions">
                  <button
                    className="btn btn-primary"
                    onClick={() => setSelectedCandidature({...candidatureItem})}
                    disabled={actionLoading}
                  >
                    ⚙️ Traiter la candidature
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedCandidature && (
        <CandidatureModal
          candidature={selectedCandidature}
          onClose={() => setSelectedCandidature(null)}
          onSubmit={handleStatusUpdate}
          loading={actionLoading}
        />
      )}
    </div>
  );
};

const CandidatureModal = ({ candidature, onClose, onSubmit, loading }) => {
  const [commentaire, setCommentaire] = useState(candidature.commentaireEntreprise || '');
  const [selectedStatus, setSelectedStatus] = useState(candidature.status || 'en_attente');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(candidature.id, selectedStatus, commentaire);
  };

  const getStatusLabel = (status) => {
    const labels = {
      'en_attente': '⏳ En attente',
      'valide': '✅ Accepter',
      'refuse': '❌ Refuser'
    };
    return labels[status] || status;
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Traiter la candidature</h3>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          <div className="candidature-summary">
            <p><strong>Étudiant:</strong> {candidature.etudiant?.prenom} {candidature.etudiant?.nom}</p>
            <p><strong>Stage:</strong> {candidature.stage?.titre}</p>
            <p><strong>Statut actuel:</strong> {getStatusLabel(candidature.status)}</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="status">Nouveau statut :</label>
              <select
                id="status"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                required
              >
                <option value="en_attente">⏳ En attente</option>
                <option value="valide">✅ Accepter</option>
                <option value="refuse">❌ Refuser</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="commentaire">
                Commentaire {selectedStatus === 'refuse' ? '(recommandé)' : '(optionnel)'}:
              </label>
              <textarea
                id="commentaire"
                value={commentaire}
                onChange={(e) => setCommentaire(e.target.value)}
                placeholder={
                  selectedStatus === 'valide' 
                    ? "Félicitations ! Voici les prochaines étapes..."
                    : selectedStatus === 'refuse'
                    ? "Merci pour votre candidature. Malheureusement..."
                    : "Votre candidature est en cours d'examen..."
                }
                rows="4"
              />
            </div>

            <div className="modal-actions">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Annuler
              </button>
              <button 
                type="submit" 
                className={`btn ${
                  selectedStatus === 'valide' ? 'btn-success' : 
                  selectedStatus === 'refuse' ? 'btn-danger' : 
                  'btn-warning'
                }`}
                disabled={loading}
              >
                {loading ? 'Traitement...' : 'Confirmer'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
 
export default CandidaturesEntreprise;