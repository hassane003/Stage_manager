// src/utils/validators.js
import { VALIDATION_RULES, FORM_VALIDATION_MESSAGES } from './constants';

/**
 * Valide si une valeur est présente (non vide)
 * @param {any} value - Valeur à valider
 * @returns {object} Résultat de validation
 */
export const validateRequired = (value) => {
  const isValid = value !== null && value !== undefined && String(value).trim() !== '';
  return {
    isValid,
    message: isValid ? '' : FORM_VALIDATION_MESSAGES.REQUIRED
  };
};

/**
 * Valide un format d'email
 * @param {string} email - Email à valider
 * @returns {object} Résultat de validation
 */
export const validateEmail = (email) => {
  if (!email) return { isValid: false, message: FORM_VALIDATION_MESSAGES.REQUIRED };
  
  const isValid = VALIDATION_RULES.EMAIL_REGEX.test(email);
  return {
    isValid,
    message: isValid ? '' : FORM_VALIDATION_MESSAGES.EMAIL_INVALID
  };
};

/**
 * Valide la longueur minimale d'un mot de passe
 * @param {string} password - Mot de passe à valider
 * @returns {object} Résultat de validation
 */
export const validatePassword = (password) => {
  if (!password) return { isValid: false, message: FORM_VALIDATION_MESSAGES.REQUIRED };
  
  const isValid = password.length >= VALIDATION_RULES.PASSWORD_MIN_LENGTH;
  return {
    isValid,
    message: isValid ? '' : FORM_VALIDATION_MESSAGES.PASSWORD_TOO_SHORT
  };
};

/**
 * Valide que deux mots de passe correspondent
 * @param {string} password - Mot de passe
 * @param {string} confirmPassword - Confirmation du mot de passe
 * @returns {object} Résultat de validation
 */
export const validatePasswordConfirmation = (password, confirmPassword) => {
  if (!confirmPassword) return { isValid: false, message: FORM_VALIDATION_MESSAGES.REQUIRED };
  
  const isValid = password === confirmPassword;
  return {
    isValid,
    message: isValid ? '' : FORM_VALIDATION_MESSAGES.PASSWORDS_DONT_MATCH
  };
};

/**
 * Valide un numéro de téléphone
 * @param {string} phone - Numéro de téléphone à valider
 * @returns {object} Résultat de validation
 */
export const validatePhone = (phone) => {
  if (!phone) return { isValid: true, message: '' }; // Optionnel
  
  const isValid = VALIDATION_RULES.PHONE_REGEX.test(phone);
  return {
    isValid,
    message: isValid ? '' : FORM_VALIDATION_MESSAGES.PHONE_INVALID
  };
};

/**
 * Valide une date (ne peut pas être dans le passé)
 * @param {string} date - Date à valider
 * @returns {object} Résultat de validation
 */
export const validateFutureDate = (date) => {
  if (!date) return { isValid: false, message: FORM_VALIDATION_MESSAGES.REQUIRED };
  
  const inputDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const isValid = inputDate >= today;
  return {
    isValid,
    message: isValid ? '' : 'La date ne peut pas être dans le passé'
  };
};

/**
 * Valide qu'une date de fin est postérieure à une date de début
 * @param {string} startDate - Date de début
 * @param {string} endDate - Date de fin
 * @returns {object} Résultat de validation
 */
export const validateDateRange = (startDate, endDate) => {
  if (!startDate || !endDate) {
    return { isValid: false, message: 'Les deux dates sont requises' };
  }
  
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  const isValid = end > start;
  return {
    isValid,
    message: isValid ? '' : 'La date de fin doit être postérieure à la date de début'
  };
};

/**
 * Valide la longueur d'un texte
 * @param {string} text - Texte à valider
 * @param {number} minLength - Longueur minimale
 * @param {number} maxLength - Longueur maximale
 * @returns {object} Résultat de validation
 */
export const validateTextLength = (text, minLength = 0, maxLength = Infinity) => {
  if (!text && minLength > 0) {
    return { isValid: false, message: FORM_VALIDATION_MESSAGES.REQUIRED };
  }
  
  const length = text ? text.trim().length : 0;
  
  if (length < minLength) {
    return {
      isValid: false,
      message: `Le texte doit contenir au moins ${minLength} caractères`
    };
  }
  
  if (length > maxLength) {
    return {
      isValid: false,
      message: `Le texte ne peut pas dépasser ${maxLength} caractères`
    };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Valide une URL
 * @param {string} url - URL à valider
 * @returns {object} Résultat de validation
 */
export const validateUrl = (url) => {
  if (!url) return { isValid: true, message: '' }; // Optionnel
  
  try {
    new URL(url.startsWith('http') ? url : `https://${url}`);
    return { isValid: true, message: '' };
  } catch {
    return {
      isValid: false,
      message: 'Format d\'URL invalide'
    };
  }
};

/**
 * Valide un fichier uploadé
 * @param {File} file - Fichier à valider
 * @param {array} allowedTypes - Types de fichiers autorisés
 * @param {number} maxSize - Taille maximale en bytes
 * @returns {object} Résultat de validation
 */
export const validateFile = (file, allowedTypes = [], maxSize = 5 * 1024 * 1024) => {
  if (!file) return { isValid: false, message: 'Aucun fichier sélectionné' };
  
  // Vérifier le type de fichier
  if (allowedTypes.length > 0 && !allowedTypes.includes(file.type)) {
    return {
      isValid: false,
      message: `Type de fichier non autorisé. Types acceptés: ${allowedTypes.join(', ')}`
    };
  }
  
  // Vérifier la taille
  if (file.size > maxSize) {
    const maxSizeMB = (maxSize / (1024 * 1024)).toFixed(1);
    return {
      isValid: false,
      message: `Le fichier est trop volumineux. Taille maximale: ${maxSizeMB}MB`
    };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Valide un formulaire complet
 * @param {object} formData - Données du formulaire
 * @param {object} validationRules - Règles de validation
 * @returns {object} Résultat de validation avec erreurs par champ
 */
export const validateForm = (formData, validationRules) => {
  const errors = {};
  let isValid = true;
  
  Object.keys(validationRules).forEach(fieldName => {
    const rules = validationRules[fieldName];
    const value = formData[fieldName];
    
    for (const rule of rules) {
      const result = rule(value, formData);
      if (!result.isValid) {
        errors[fieldName] = result.message;
        isValid = false;
        break; // Premier erreur trouvée pour ce champ
      }
    }
  });
  
  return { isValid, errors };
};

/**
 * Valide un formulaire d'inscription étudiant
 * @param {object} formData - Données du formulaire
 * @returns {object} Résultat de validation
 */
export const validateStudentRegistration = (formData) => {
  const rules = {
    nom: [validateRequired],
    prenom: [validateRequired],
    email: [validateRequired, validateEmail],
    motdepasse: [validateRequired, validatePassword],
    confirmPassword: [
      validateRequired,
      (value) => validatePasswordConfirmation(formData.motdepasse, value)
    ],
    niveau: [validateRequired],
    filière: [validateRequired]
  };
  
  return validateForm(formData, rules);
};

/**
 * Valide un formulaire d'inscription entreprise
 * @param {object} formData - Données du formulaire
 * @returns {object} Résultat de validation
 */
export const validateCompanyRegistration = (formData) => {
  const rules = {
    nom: [validateRequired],
    prenom: [validateRequired],
    email: [validateRequired, validateEmail],
    motdepasse: [validateRequired, validatePassword],
    confirmPassword: [
      validateRequired,
      (value) => validatePasswordConfirmation(formData.motdepasse, value)
    ],
    nomEntreprise: [validateRequired],
    secteur: [validateRequired]
  };
  
  return validateForm(formData, rules);
};

/**
 * Valide un formulaire de connexion
 * @param {object} formData - Données du formulaire
 * @returns {object} Résultat de validation
 */
export const validateLogin = (formData) => {
  const rules = {
    email: [validateRequired, validateEmail],
    motdepasse: [validateRequired]
  };
  
  return validateForm(formData, rules);
};

/**
 * Valide un formulaire de demande de stage
 * @param {object} formData - Données du formulaire
 * @returns {object} Résultat de validation
 */
export const validateStageRequest = (formData) => {
  const rules = {
    titre: [validateRequired, (value) => validateTextLength(value, 5, 100)],
    description: [validateRequired, (value) => validateTextLength(value, 20, 1000)],
    dateDébut: [validateRequired, validateFutureDate],
    dateFin: [
      validateRequired,
      (value) => validateDateRange(formData.dateDébut, value)
    ],
    entrepriseNom: [validateRequired]
  };
  
  return validateForm(formData, rules);
};

/**
 * Valide un formulaire de création d'offre de stage
 * @param {object} formData - Données du formulaire
 * @returns {object} Résultat de validation
 */
export const validateStageOffer = (formData) => {
  const rules = {
    titre: [validateRequired, (value) => validateTextLength(value, 5, 100)],
    description: [validateRequired, (value) => validateTextLength(value, 50, 2000)],
    dateDébut: [validateRequired, validateFutureDate],
    dateFin: [
      validateRequired,
      (value) => validateDateRange(formData.dateDébut, value)
    ],
    lieu: [validateRequired],
    typeStage: [validateRequired]
  };
  
  return validateForm(formData, rules);
};

/**
 * Valide un commentaire
 * @param {string} comment - Commentaire à valider
 * @returns {object} Résultat de validation
 */
export const validateComment = (comment) => {
  return validateTextLength(comment, 10, 500);
};

/**
 * Valide un profil utilisateur
 * @param {object} profileData - Données du profil
 * @returns {object} Résultat de validation
 */
export const validateUserProfile = (profileData) => {
  const rules = {
    nom: [validateRequired],
    prenom: [validateRequired],
    email: [validateRequired, validateEmail],
    téléphone: [validatePhone]
  };
  
  if (profileData.siteWeb) {
    rules.siteWeb = [validateUrl];
  }
  
  return validateForm(profileData, rules);
};

/**
 * Utilitaire pour créer des validateurs personnalisés
 * @param {function} validatorFn - Fonction de validation
 * @param {string} errorMessage - Message d'erreur
 * @returns {function} Validateur
 */
export const createValidator = (validatorFn, errorMessage) => {
  return (value) => {
    const isValid = validatorFn(value);
    return {
      isValid,
      message: isValid ? '' : errorMessage
    };
  };
};

/**
 * Valide une liste de valeurs avec le même validateur
 * @param {array} values - Valeurs à valider
 * @param {function} validator - Fonction de validation
 * @returns {object} Résultat de validation
 */
export const validateArray = (values, validator) => {
  if (!Array.isArray(values)) {
    return { isValid: false, message: 'Une liste est attendue' };
  }
  
  for (let i = 0; i < values.length; i++) {
    const result = validator(values[i]);
    if (!result.isValid) {
      return {
        isValid: false,
        message: `Élément ${i + 1}: ${result.message}`
      };
    }
  }
  
  return { isValid: true, message: '' };
};

/**
 * Valide qu'une valeur est dans une liste d'options
 * @param {any} value - Valeur à valider
 * @param {array} options - Options valides
 * @returns {object} Résultat de validation
 */
export const validateOption = (value, options) => {
  if (!value) return { isValid: false, message: FORM_VALIDATION_MESSAGES.REQUIRED };
  
  const isValid = options.includes(value);
  return {
    isValid,
    message: isValid ? '' : 'Option non valide'
  };
};