 
// src/utils/formatters.js
import { DATE_FORMAT_OPTIONS, SHORT_DATE_FORMAT_OPTIONS } from './constants';

/**
 * Formate une date en français
 * @param {string|Date} date - La date à formater
 * @param {boolean} short - Format court ou long
 * @returns {string} Date formatée
 */
export const formatDate = (date, short = true) => {
  if (!date) return '';
  
  const dateObj = new Date(date);
  if (isNaN(dateObj.getTime())) return '';
  
  const options = short ? SHORT_DATE_FORMAT_OPTIONS : DATE_FORMAT_OPTIONS;
  return dateObj.toLocaleDateString('fr-FR', options);
};

/**
 * Formate une date et heure
 * @param {string|Date} date - La date à formater
 * @returns {string} Date et heure formatées
 */
export const formatDateTime = (date) => {
  if (!date) return '';
  
  const dateObj = new Date(date);
  if (isNaN(dateObj.getTime())) return '';
  
  return dateObj.toLocaleString('fr-FR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
};

/**
 * Formate un nom complet
 * @param {string} prenom - Prénom
 * @param {string} nom - Nom
 * @returns {string} Nom complet formaté
 */
export const formatFullName = (prenom, nom) => {
  if (!prenom && !nom) return '';
  return `${prenom || ''} ${nom || ''}`.trim();
};

/**
 * Capitalise la première lettre d'une chaîne
 * @param {string} str - Chaîne à capitaliser
 * @returns {string} Chaîne capitalisée
 */
export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Formate un statut pour l'affichage
 * @param {string} status - Statut à formater
 * @returns {string} Statut formaté
 */
export const formatStatus = (status) => {
  if (!status) return '';
  
  const statusMap = {
    'en attente': 'En attente',
    'validé': 'Validé',
    'refusé': 'Refusé',
    'actif': 'Actif',
    'inactif': 'Inactif'
  };
  
  return statusMap[status] || capitalize(status);
};

/**
 * Formate un rôle pour l'affichage
 * @param {string} role - Rôle à formater
 * @returns {string} Rôle formaté
 */
export const formatRole = (role) => {
  if (!role) return '';
  
  const roleMap = {
    'etudiant': 'Étudiant',
    'entreprise': 'Entreprise',
    'admin': 'Administrateur'
  };
  
  return roleMap[role] || capitalize(role);
};

/**
 * Tronque un texte à une longueur donnée
 * @param {string} text - Texte à tronquer
 * @param {number} maxLength - Longueur maximale
 * @param {string} suffix - Suffixe à ajouter (par défaut '...')
 * @returns {string} Texte tronqué
 */
export const truncateText = (text, maxLength = 100, suffix = '...') => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + suffix;
};

/**
 * Formate un numéro de téléphone
 * @param {string} phone - Numéro à formater
 * @returns {string} Numéro formaté
 */
export const formatPhone = (phone) => {
  if (!phone) return '';
  
  // Supprime tous les caractères non numériques
  const cleaned = phone.replace(/\D/g, '');
  
  // Formate pour un numéro français (10 chiffres)
  if (cleaned.length === 10) {
    return cleaned.replace(/(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5');
  }
  
  // Formate pour un numéro international
  if (cleaned.length > 10) {
    return `+${cleaned.substring(0, cleaned.length - 10)} ${formatPhone(cleaned.substring(cleaned.length - 10))}`;
  }
  
  return phone;
};

/**
 * Formate une adresse email (masque partiellement)
 * @param {string} email - Email à formater
 * @param {boolean} mask - Masquer partiellement l'email
 * @returns {string} Email formaté
 */
export const formatEmail = (email, mask = false) => {
  if (!email) return '';
  
  if (!mask) return email.toLowerCase();
  
  const [local, domain] = email.split('@');
  if (!domain) return email;
  
  const maskedLocal = local.length > 2 
    ? local.substring(0, 2) + '*'.repeat(local.length - 2)
    : local;
    
  return `${maskedLocal}@${domain}`.toLowerCase();
};

/**
 * Formate une durée en jours
 * @param {string|Date} startDate - Date de début
 * @param {string|Date} endDate - Date de fin
 * @returns {string} Durée formatée
 */
export const formatDuration = (startDate, endDate) => {
  if (!startDate || !endDate) return '';
  
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  if (isNaN(start.getTime()) || isNaN(end.getTime())) return '';
  
  const diffTime = Math.abs(end - start);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays < 7) {
    return `${diffDays} jour${diffDays > 1 ? 's' : ''}`;
  } else if (diffDays < 30) {
    const weeks = Math.floor(diffDays / 7);
    return `${weeks} semaine${weeks > 1 ? 's' : ''}`;
  } else if (diffDays < 365) {
    const months = Math.floor(diffDays / 30);
    return `${months} mois`;
  } else {
    const years = Math.floor(diffDays / 365);
    return `${years} an${years > 1 ? 's' : ''}`;
  }
};

/**
 * Formate un pourcentage
 * @param {number} value - Valeur
 * @param {number} total - Total
 * @param {number} decimals - Nombre de décimales
 * @returns {string} Pourcentage formaté
 */
export const formatPercentage = (value, total, decimals = 1) => {
  if (!total || total === 0) return '0%';
  const percentage = ((value / total) * 100).toFixed(decimals);
  return `${percentage}%`;
};

/**
 * Formate un nombre avec des espaces comme séparateurs de milliers
 * @param {number} number - Nombre à formater
 * @returns {string} Nombre formaté
 */
export const formatNumber = (number) => {
  if (number === null || number === undefined) return '';
  return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
};

/**
 * Formate une taille de fichier
 * @param {number} bytes - Taille en bytes
 * @returns {string} Taille formatée
 */
export const formatFileSize = (bytes) => {
  if (!bytes || bytes === 0) return '0 B';
  
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  
  return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
};

/**
 * Formate une adresse sur plusieurs lignes
 * @param {object} address - Objet adresse
 * @returns {string} Adresse formatée
 */
export const formatAddress = (address) => {
  if (!address) return '';
  
  const parts = [
    address.street,
    address.city,
    address.postalCode,
    address.country
  ].filter(Boolean);
  
  return parts.join(', ');
};

/**
 * Génère des initiales à partir d'un nom complet
 * @param {string} fullName - Nom complet
 * @returns {string} Initiales
 */
export const getInitials = (fullName) => {
  if (!fullName) return '';
  
  return fullName
    .split(' ')
    .map(name => name.charAt(0).toUpperCase())
    .join('')
    .substring(0, 2);
};

/**
 * Formate une URL pour s'assurer qu'elle commence par http/https
 * @param {string} url - URL à formater
 * @returns {string} URL formatée
 */
export const formatUrl = (url) => {
  if (!url) return '';
  
  if (!/^https?:\/\//i.test(url)) {
    return `https://${url}`;
  }
  
  return url;
};