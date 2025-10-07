// src/components/Navbar.js
import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Fonction pour vérifier si le lien est actif
  const isActiveLink = (path) => {
    return location.pathname === path || location.pathname.startsWith(path);
  };

  const getNavLinks = () => {
    if (!user) return null;

    switch (user.role) {
      case 'etudiant':
        return (
          <>
            <Link 
              to="/etudiant/dashboard" 
              className={`nav-link ${isActiveLink('/etudiant/dashboard') ? 'active' : ''}`}
            >
              <span className="nav-icon">📊</span>
              Dashboard
            </Link>
            <Link 
              to="/etudiant/mes-demandes" 
              className={`nav-link ${isActiveLink('/etudiant/mes-demandes') ? 'active' : ''}`}
            >
              <span className="nav-icon">📋</span>
              Mes Demandes
            </Link>
            <Link 
              to="/etudiant/demande-stage" 
              className={`nav-link ${isActiveLink('/etudiant/demande-stage') ? 'active' : ''}`}
            >
              <span className="nav-icon">➕</span>
              Nouvelle Demande
            </Link>
          </>
        );
      case 'entreprise':
        return (
          <>
            <Link 
              to="/entreprise/dashboard" 
              className={`nav-link ${isActiveLink('/entreprise/dashboard') ? 'active' : ''}`}
            >
              <span className="nav-icon">📊</span>
              Dashboard
            </Link>
            <Link 
              to="/entreprise/candidatures" 
              className={`nav-link ${isActiveLink('/entreprise/candidatures') ? 'active' : ''}`}
            >
              <span className="nav-icon">📄</span>
              Candidatures
            </Link>
            <Link 
              to="/entreprise/creer-stage" 
              className={`nav-link ${isActiveLink('/entreprise/creer-stage') ? 'active' : ''}`}
            >
              <span className="nav-icon">🎯</span>
              Créer Stage
            </Link>
          </>
        );
      case 'admin':
        return (
          <>
            <Link 
              to="/admin/dashboard" 
              className={`nav-link ${isActiveLink('/admin/dashboard') ? 'active' : ''}`}
            >
              <span className="nav-icon">📊</span>
              Dashboard
            </Link>
            <Link 
              to="/admin/utilisateurs" 
              className={`nav-link ${isActiveLink('/admin/utilisateurs') ? 'active' : ''}`}
            >
              <span className="nav-icon">👥</span>
              Utilisateurs
            </Link>
            <Link 
              to="/admin/statistiques" 
              className={`nav-link ${isActiveLink('/admin/statistiques') ? 'active' : ''}`}
            >
              <span className="nav-icon">📈</span>
              Statistiques
            </Link>
          </>
        );
      default:
        return null;
    }
  };

  // Fonction pour obtenir le badge de rôle avec couleur
  const getRoleBadge = (role) => {
    const badges = {
      'etudiant': { icon: '🎓', label: 'Étudiant', color: 'blue' },
      'entreprise': { icon: '🏢', label: 'Entreprise', color: 'green' },
      'admin': { icon: '👑', label: 'Admin', color: 'purple' }
    };
    return badges[role] || { icon: '👤', label: role, color: 'gray' };
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo Brand avec EasyStage */}
        <Link to="/" className="nav-brand">
          <div className="brand-logo-container">
            <img 
              src="/EASYSTAGE.png" 
              className="brand-logo"
              onError={(e) => {
                // Fallback si l'image ne charge pas
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div className="brand-fallback" style={{display: 'none'}}>
              🎓
            </div>
          </div>
          <div className="brand-text-container">

          </div>
        </Link>
        
        <div className="nav-menu">
          {isAuthenticated ? (
            <>
              {/* Liens de navigation avec icônes */}
              <div className="nav-links-container">
                {getNavLinks()}
              </div>

              {/* Section utilisateur modernisée */}
              <div className="nav-user">
                <div className="user-avatar">
                  <div className="avatar-circle">
                    {user.prenom?.charAt(0).toUpperCase() || '👤'}
                  </div>
                </div>
                
                <div className="user-info">
                  <div className="user-name">
                    {user.prenom} {user.nom}
                  </div>
                  <div className={`user-role role-${getRoleBadge(user.role).color}`}>
                    <span className="role-icon">{getRoleBadge(user.role).icon}</span>
                    {getRoleBadge(user.role).label}
                  </div>
                </div>

                <button onClick={handleLogout} className="logout-btn">
                  <span className="logout-icon">🚪</span>
                  <span className="logout-text">Déconnexion</span>
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="nav-links-container">
                <Link to="/login" className="nav-link login-link">
                  <span className="nav-icon">🔑</span>
                  Connexion
                </Link>
                <Link to="/register" className="nav-link register-link">
                  <span className="nav-icon">📝</span>
                  Inscription
                </Link>
              </div>
            </>
          )}
        </div>

        {/* Menu mobile hamburger */}
        <button className="mobile-menu-btn" onClick={() => {
          const navMenu = document.querySelector('.nav-menu');
          navMenu.classList.toggle('mobile-active');
        }}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Indicateur de connexion */}
      {isAuthenticated && (
        <div className="connection-indicator">
          <div className="connection-dot"></div>
          <span className="connection-text">Connecté</span>
        </div>
      )}
    </nav>
  );
};

export default Navbar;