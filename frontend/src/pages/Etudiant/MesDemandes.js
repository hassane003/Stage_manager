// src/pages/Etudiant/MesDemandes.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import StatusBadge from '../../components/StatusBadge';
import LoadingSpinner from '../../components/LoadingSpinner';
import './Etudiant.css';

const MesDemandes = () => {
  const [candidatures, setCandidatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchCandidatures();
  }, []);

  // 🐛 DEBUG useEffect - Se déclenche quand candidatures change
  useEffect(() => {
    if (candidatures.length > 0) {
      console.log('🔍 DEBUG FRONTEND - useEffect candidatures mise à jour:');
      console.log('   📊 Nombre total:', candidatures.length);
      
      candidatures.forEach((c, i) => {
        console.log(`   ${i+1}. ID: ${c.id} | Status: "${c.status}" | Stage: ${c.stage?.titre || 'N/A'}`);
      });
      
      // Compter les statuts avec debug détaillé
      const counts = {
        en_attente: candidatures.filter(c => c.status === 'en_attente').length,
        valide: candidatures.filter(c => c.status === 'valide').length,
        refuse: candidatures.filter(c => c.status === 'refuse').length,
        autres: candidatures.filter(c => !['en_attente', 'valide', 'refuse'].includes(c.status)).length
      };
      
      console.log('📊 Compteurs frontend détaillés:', counts);
      
      // Lister les statuts uniques
      const statutsUniques = [...new Set(candidatures.map(c => c.status))];
      console.log('🏷️ Statuts uniques trouvés:', statutsUniques);
    } else {
      console.log('⚠️ DEBUG: Aucune candidature dans le state');
    }
  }, [candidatures]);

  const fetchCandidatures = async () => {
    console.log('🚀 Début fetchCandidatures');
    
    try {
      console.log('📡 Envoi de la requête API...');
      const response = await api.get('/etudiant/mes-demandes');
      
      console.log('📥 Réponse API reçue:', {
        status: response.status,
        dataKeys: Object.keys(response.data || {}),
        candidaturesLength: response.data?.candidatures?.length || 0,
        fullResponse: response.data // 🐛 Voir toute la réponse
      });
      
      const candidaturesData = response.data.candidatures || [];
      
      // 🐛 DEBUG DÉTAILLÉ: Voir toute la structure reçue
      console.log('📋 STRUCTURE COMPLÈTE des candidatures reçues:');
      candidaturesData.forEach((c, index) => {
        console.log(`   === Candidature ${index + 1} ===`);
        console.log(`   - ID: ${c.id}`);
        console.log(`   - Status: "${c.status}" (type: ${typeof c.status})`);
        console.log(`   - Stage:`, c.stage);
        console.log(`   - Entreprise:`, c.entreprise);
        console.log(`   - Date postulation: ${c.datePostulation}`);
        console.log(`   - Commentaire: ${c.commentaireEntreprise || 'Aucun'}`);
        console.log(`   - OBJET COMPLET:`, c); // 🐛 Voir l'objet entier
        console.log('   ==================');
      });
      
      // Compter par statut avec valeurs exactes
      const statuts = {};
      candidaturesData.forEach(c => {
        const status = c.status;
        statuts[status] = (statuts[status] || 0) + 1;
      });
      console.log('📊 Répartition EXACTE des statuts côté frontend:', statuts);
      
      // 🐛 DEBUG: Vérifier les statuts un par un
      console.log('🔍 ANALYSE STATUT PAR STATUT:');
      candidaturesData.forEach((c, i) => {
        console.log(`   Candidature ${i+1}: status="${c.status}"`);
        console.log(`     - Est en_attente? ${c.status === 'en_attente'}`);
        console.log(`     - Est valide? ${c.status === 'valide'}`);
        console.log(`     - Est refuse? ${c.status === 'refuse'}`);
        console.log(`     - Code char du premier caractère: ${c.status ? c.status.charCodeAt(0) : 'N/A'}`);
      });
      
      // Vérifier si les données sont bien structurées
      console.log('🔍 Vérification structure:', {
        'Premier élément': candidaturesData[0] || 'Aucun',
        'A un status': candidaturesData[0]?.hasOwnProperty('status'),
        'A un stage': candidaturesData[0]?.hasOwnProperty('stage'),
        'A une entreprise': candidaturesData[0]?.hasOwnProperty('entreprise')
      });
      
      setCandidatures(candidaturesData);
      console.log('✅ setCandidatures appelé avec', candidaturesData.length, 'éléments');
      
    } catch (err) {
      console.error('❌ Erreur dans fetchCandidatures:', err);
      console.error('   - Message:', err.message);
      console.error('   - Response:', err.response?.data);
      console.error('   - Status:', err.response?.status);
      
      setError('Erreur lors de la récupération des candidatures');
    } finally {
      setLoading(false);
      console.log('🏁 fetchCandidatures terminé - loading mis à false');
    }
  };

  const handleDelete = async (candidatureId) => {
    console.log('🗑️ Tentative de suppression candidature ID:', candidatureId);
    
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette candidature ?')) {
      console.log('🚫 Suppression annulée par l\'utilisateur');
      return;
    }

    try {
      console.log('📡 Envoi requête de suppression...');
      await api.delete(`/etudiant/mes-demandes/${candidatureId}`);
      
      const nouvelleListe = candidatures.filter(c => c.id !== candidatureId);
      console.log('✅ Suppression réussie, nouvelle liste:', nouvelleListe.length, 'éléments');
      
      setCandidatures(nouvelleListe);
    } catch (err) {
      console.error('❌ Erreur suppression:', err);
      setError(err.response?.data?.message || 'Erreur lors de la suppression');
    }
  };

  // 🐛 DEBUG: Analyser le filtrage
  const filteredCandidatures = candidatures.filter(candidature => {
    if (filter === 'all') return true;
    const match = candidature.status === filter;
    console.log(`🔍 Filtre "${filter}" - Candidature ${candidature.id} (status: "${candidature.status}") => ${match ? '✅' : '❌'}`);
    return match;
  });

  console.log('📋 RENDU COMPOSANT:', {
    'Total candidatures': candidatures.length,
    'Filtre actuel': filter,
    'Candidatures filtrées': filteredCandidatures.length,
    'Loading': loading,
    'Error': error
  });

  if (loading) {
    console.log('⏳ Affichage LoadingSpinner');
    return <LoadingSpinner />;
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Mes Demandes de Stage</h1>
        <Link to="/etudiant/demande-stage" className="btn btn-primary">
          📝 Nouvelle demande
        </Link>
      </div>

      {error && <div className="error-message">{error}</div>}

      

      <div className="filters">
        <h3>Filtrer par statut :</h3>
        <div className="filter-buttons">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => {
              console.log('🔄 Changement filtre vers: all');
              setFilter('all');
            }}
          >
            Toutes ({candidatures.length})
          </button>
          <button 
            className={`filter-btn ${filter === 'en_attente' ? 'active' : ''}`}
            onClick={() => {
              console.log('🔄 Changement filtre vers: en_attente');
              setFilter('en_attente');
            }}
          >
            En attente ({candidatures.filter(c => c.status === 'en_attente').length})
          </button>
          <button 
            className={`filter-btn ${filter === 'valide' ? 'active' : ''}`}
            onClick={() => {
              console.log('🔄 Changement filtre vers: valide');
              setFilter('valide');
            }}
          >
            Validées ({candidatures.filter(c => c.status === 'valide').length})
          </button>
          <button 
            className={`filter-btn ${filter === 'refuse' ? 'active' : ''}`}
            onClick={() => {
              console.log('🔄 Changement filtre vers: refuse');
              setFilter('refuse');
            }}
          >
            Refusées ({candidatures.filter(c => c.status === 'refuse').length})
          </button>
        </div>
      </div>

      {filteredCandidatures.length === 0 ? (
        <div className="empty-state">
          <h3>Aucune candidature trouvée</h3>
          {filter === 'all' ? (
            <p>Vous n'avez pas encore soumis de demande de stage.</p>
          ) : (
            <p>Aucune candidature avec le statut "{filter}".</p>
          )}
          <Link to="/etudiant/demande-stage" className="btn btn-primary">
            Créer ma première demande
          </Link>
        </div>
      ) : (
        <div className="candidatures-list">
          {filteredCandidatures.map((candidature) => {
            console.log(`🎨 Rendu candidature ${candidature.id} avec status "${candidature.status}"`);
            
            return (
              <div key={candidature.id} className="candidature-card">
                <div className="card-header">
                  <div>
                    <h3>{candidature.stage?.titre || 'Stage'}</h3>
                    <p className="text-muted">{candidature.entreprise?.nom || 'Entreprise'}</p>
                  </div>
                  <StatusBadge status={candidature.status} />
                </div>

                <div className="card-content">
                  <div className="candidature-details">
                    <div className="detail-item">
                      <strong>Date de postulation:</strong>
                      <span>{new Date(candidature.datePostulation).toLocaleDateString('fr-FR')}</span>
                    </div>

                    {candidature.stage?.dateDebut && (
                      <div className="detail-item">
                        <strong>Date de début:</strong>
                        <span>{new Date(candidature.stage.dateDebut).toLocaleDateString('fr-FR')}</span>
                      </div>
                    )}

                    {candidature.stage?.dateFin && (
                      <div className="detail-item">
                        <strong>Date de fin:</strong>
                        <span>{new Date(candidature.stage.dateFin).toLocaleDateString('fr-FR')}</span>
                      </div>
                    )}

                    {candidature.stage?.lieu && (
                      <div className="detail-item">
                        <strong>Lieu:</strong>
                        <span>{candidature.stage.lieu}</span>
                      </div>
                    )}

                    {candidature.stage?.remuneration && (
                      <div className="detail-item">
                        <strong>Rémunération:</strong>
                        <span>{candidature.stage.remuneration}</span>
                      </div>
                    )}

                    {candidature.stage?.typeStage && (
                      <div className="detail-item">
                        <strong>Type de stage:</strong>
                        <span>{candidature.stage.typeStage}</span>
                      </div>
                    )}

                    {candidature.stage?.description && (
                      <div className="detail-item">
                        <strong>Description:</strong>
                        <p>{candidature.stage.description}</p>
                      </div>
                    )}

                    {candidature.commentaireEntreprise && (
                      <div className="detail-item">
                        <strong>Commentaire de l'entreprise:</strong>
                        <p className="comment-text">{candidature.commentaireEntreprise}</p>
                      </div>
                    )}
                  </div>

                  {/* Messages de statut visuels */}
                  {candidature.status === 'valide' && (
                    <div className="status-message success">
                      🎉 Félicitations ! Votre candidature a été acceptée !
                    </div>
                  )}
                  
                  {candidature.status === 'refuse' && (
                    <div className="status-message error">
                      😔 Votre candidature n'a pas été retenue cette fois-ci.
                    </div>
                  )}
                  
                  {candidature.status === 'en_attente' && (
                    <div className="status-message pending">
                      ⏳ Votre candidature est en cours d'examen.
                    </div>
                  )}

                  {/* Actions disponibles seulement pour les candidatures en attente */}
                  {candidature.status === 'en_attente' && (
                    <div className="card-actions">
                      <button 
                        className="btn btn-danger"
                        onClick={() => handleDelete(candidature.id)}
                      >
                        🗑️ Supprimer
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MesDemandes;