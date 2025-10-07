// src/pages/Etudiant/EtudiantDashboard.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../services/api';
import StatusBadge from '../../components/StatusBadge';
import LoadingSpinner from '../../components/LoadingSpinner';
import './Etudiant.css';

const EtudiantDashboard = () => {
  const { user } = useAuth();
  const [candidatures, setCandidatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCandidatures();
  }, []);

  // 🐛 DEBUG useEffect - Se déclenche quand candidatures change
  useEffect(() => {
    if (candidatures.length > 0) {
      console.log('🏠 DEBUG DASHBOARD - candidatures mise à jour:');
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
      
      console.log('📊 Compteurs dashboard détaillés:', counts);
      
      // Lister les statuts uniques
      const statutsUniques = [...new Set(candidatures.map(c => c.status))];
      console.log('🏷️ Statuts uniques dashboard:', statutsUniques);
    } else {
      console.log('⚠️ DEBUG DASHBOARD: Aucune candidature dans le state');
    }
  }, [candidatures]);

  const fetchCandidatures = async () => {
    console.log('🚀 DASHBOARD - Début fetchCandidatures');
    
    try {
      console.log('📡 DASHBOARD - Envoi de la requête API...');
      const response = await api.get('/etudiant/mes-demandes');
      
      console.log('📥 DASHBOARD - Réponse API reçue:', {
        status: response.status,
        dataKeys: Object.keys(response.data || {}),
        candidaturesLength: response.data?.candidatures?.length || 0,
        fullResponse: response.data // 🐛 Voir toute la réponse
      });
      
      const candidaturesData = response.data.candidatures || [];
      
      // 🐛 DEBUG DÉTAILLÉ: Voir toute la structure reçue
      console.log('📋 DASHBOARD - STRUCTURE COMPLÈTE des candidatures reçues:');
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
      console.log('📊 DASHBOARD - Répartition EXACTE des statuts:', statuts);
      
      // 🐛 DEBUG: Vérifier les statuts un par un
      console.log('🔍 DASHBOARD - ANALYSE STATUT PAR STATUT:');
      candidaturesData.forEach((c, i) => {
        console.log(`   Candidature ${i+1}: status="${c.status}"`);
        console.log(`     - Est en_attente? ${c.status === 'en_attente'}`);
        console.log(`     - Est valide? ${c.status === 'valide'}`);
        console.log(`     - Est refuse? ${c.status === 'refuse'}`);
        console.log(`     - Code char du premier caractère: ${c.status ? c.status.charCodeAt(0) : 'N/A'}`);
      });
      
      setCandidatures(candidaturesData);
      console.log('✅ DASHBOARD - setCandidatures appelé avec', candidaturesData.length, 'éléments');
      
    } catch (err) {
      console.error('❌ DASHBOARD - Erreur dans fetchCandidatures:', err);
      console.error('   - Message:', err.message);
      console.error('   - Response:', err.response?.data);
      console.error('   - Status:', err.response?.status);
      
      setError('Erreur lors de la récupération des candidatures');
    } finally {
      setLoading(false);
      console.log('🏁 DASHBOARD - fetchCandidatures terminé - loading mis à false');
    }
  };

  console.log('🏠 DASHBOARD - RENDU COMPOSANT:', {
    'Total candidatures': candidatures.length,
    'Loading': loading,
    'Error': error,
    'User': user?.prenom + ' ' + user?.nom
  });

  if (loading) {
    console.log('⏳ DASHBOARD - Affichage LoadingSpinner');
    return <LoadingSpinner />;
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Tableau de bord - Étudiant</h1>
        <p>Bienvenue, {user.prenom} {user.nom}</p>
      </div>


      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon">📝</div>
          <div className="stat-info">
            <h3>{candidatures.length}</h3>
            <p>Candidatures totales</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div className="stat-info">
            <h3>{candidatures.filter(c => {
              const isMatch = c.status === 'en_attente';
              console.log(`🔍 STAT en_attente - Candidature ${c.id}: "${c.status}" => ${isMatch}`);
              return isMatch;
            }).length}</h3>
            <p>En attente</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <h3>{candidatures.filter(c => {
              const isMatch = c.status === 'valide';
              console.log(`🔍 STAT valide - Candidature ${c.id}: "${c.status}" => ${isMatch}`);
              return isMatch;
            }).length}</h3>
            <p>Validées</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">❌</div>
          <div className="stat-info">
            <h3>{candidatures.filter(c => {
              const isMatch = c.status === 'refuse';
              console.log(`🔍 STAT refuse - Candidature ${c.id}: "${c.status}" => ${isMatch}`);
              return isMatch;
            }).length}</h3>
            <p>Refusées</p>
          </div>
        </div>
      </div>

      <div className="dashboard-actions">
        <Link to="/etudiant/demande-stage" className="action-button primary">
          📝 Nouvelle demande de stage
        </Link>
        <Link to="/etudiant/mes-demandes" className="action-button secondary">
          📋 Voir toutes mes demandes
        </Link>
      </div>

      <div className="recent-applications">
        <h2>Candidatures récentes</h2>
        {error && <div className="error-message">{error}</div>}
        
        {candidatures.length === 0 ? (
          <div className="empty-state">
            <p>Aucune candidature pour le moment.</p>
            <Link to="/etudiant/demande-stage" className="action-button primary">
              Faire une première demande
            </Link>
          </div>
        ) : (
          <div className="applications-grid">
            {candidatures.slice(0, 3).map((candidature) => {
              console.log(`🎨 DASHBOARD - Rendu candidature ${candidature.id} avec status "${candidature.status}"`);
              
              return (
                <div key={candidature.id} className="application-card">
                  <div className="card-header">
                    <h3>{candidature.stage?.titre || 'Stage'}</h3>
                    <StatusBadge status={candidature.status} />
                  </div>
                  
                  <div className="card-content">
                    <p><strong>Entreprise:</strong> {candidature.entreprise?.nom || 'N/A'}</p>
                    <p><strong>Date de postulation:</strong> {
                      new Date(candidature.datePostulation).toLocaleDateString('fr-FR')
                    }</p>
                    
                    {candidature.stage?.dateDebut && (
                      <p><strong>Début prévu:</strong> {
                        new Date(candidature.stage.dateDebut).toLocaleDateString('fr-FR')
                      }</p>
                    )}
                    
                    {candidature.stage?.dateFin && (
                      <p><strong>Fin prévue:</strong> {
                        new Date(candidature.stage.dateFin).toLocaleDateString('fr-FR')
                      }</p>
                    )}
                    
                    {candidature.stage?.lieu && (
                      <p><strong>Lieu:</strong> {candidature.stage.lieu}</p>
                    )}
                    
                    {candidature.stage?.remuneration && (
                      <p><strong>Rémunération:</strong> {candidature.stage.remuneration}</p>
                    )}
                    
                    {candidature.commentaireEntreprise && (
                      <div className="comment">
                        <strong>Commentaire de l'entreprise:</strong>
                        <p>{candidature.commentaireEntreprise}</p>
                      </div>
                    )}
                    
                    {/* Affichage d'un message selon le statut */}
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
                  </div>
                </div>
              );
            })}
          </div>
        )}
        
        {candidatures.length > 3 && (
          <div className="see-more">
            <Link to="/etudiant/mes-demandes" className="action-button secondary">
              Voir toutes les candidatures ({candidatures.length})
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default EtudiantDashboard;