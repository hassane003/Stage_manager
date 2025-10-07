 
// src/utils/constants.js

export const API_BASE_URL = 'http://localhost:5000/api';

export const USER_ROLES = {
  ETUDIANT: 'etudiant',
  ENTREPRISE: 'entreprise',
  ADMIN: 'admin'
};

export const CANDIDATURE_STATUS = {
  EN_ATTENTE: 'en attente',
  VALIDE: 'validé',
  REFUSE: 'refusé'
};

export const STAGE_STATUS = {
  EN_ATTENTE: 'en attente',
  VALIDE: 'validé',
  REFUSE: 'refusé'
};

export const DASHBOARD_ROUTES = {
  [USER_ROLES.ETUDIANT]: '/etudiant/dashboard',
  [USER_ROLES.ENTREPRISE]: '/entreprise/dashboard',
  [USER_ROLES.ADMIN]: '/admin/dashboard'
};

export const STATUS_COLORS = {
  [CANDIDATURE_STATUS.EN_ATTENTE]: {
    bg: '#fef3c7',
    text: '#d97706',
    icon: '⏳'
  },
  [CANDIDATURE_STATUS.VALIDE]: {
    bg: '#dcfce7',
    text: '#16a34a',
    icon: '✅'
  },
  [CANDIDATURE_STATUS.REFUSE]: {
    bg: '#fee2e2',
    text: '#dc2626',
    icon: '❌'
  }
};

export const ROLE_LABELS = {
  [USER_ROLES.ETUDIANT]: 'Étudiant',
  [USER_ROLES.ENTREPRISE]: 'Entreprise',
  [USER_ROLES.ADMIN]: 'Administrateur'
};

export const ROLE_ICONS = {
  [USER_ROLES.ETUDIANT]: '👨‍🎓',
  [USER_ROLES.ENTREPRISE]: '🏢',
  [USER_ROLES.ADMIN]: '⚙️'
};

export const DATE_FORMAT_OPTIONS = {
  year: 'numeric',
  month: 'long',
  day: 'numeric'
};

export const SHORT_DATE_FORMAT_OPTIONS = {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit'
};

export const MESSAGE_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info'
};

export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  THEME: 'theme'
};

export const VALIDATION_RULES = {
  PASSWORD_MIN_LENGTH: 6,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_REGEX: /^[\+]?[\d\s\-\(\)]{10,}$/
};

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [5, 10, 20, 50]
};

export const FORM_VALIDATION_MESSAGES = {
  REQUIRED: 'Ce champ est obligatoire',
  EMAIL_INVALID: 'Format d\'email invalide',
  PASSWORD_TOO_SHORT: `Le mot de passe doit contenir au moins ${VALIDATION_RULES.PASSWORD_MIN_LENGTH} caractères`,
  PASSWORDS_DONT_MATCH: 'Les mots de passe ne correspondent pas',
  PHONE_INVALID: 'Format de téléphone invalide'
};

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500
};

export const STAGE_TYPES = [
  { value: 'temps plein', label: 'Temps plein' },
  { value: 'temps partiel', label: 'Temps partiel' },
  { value: 'stage alterné', label: 'Stage alterné' },
  { value: 'stage d\'observation', label: 'Stage d\'observation' }
];

export const NIVEAUX_ETUDES = [
  { value: 'bac+1', label: 'Bac+1' },
  { value: 'bac+2', label: 'Bac+2' },
  { value: 'bac+3', label: 'Bac+3' },
  { value: 'bac+4', label: 'Bac+4' },
  { value: 'bac+5', label: 'Bac+5' },
  { value: 'doctorat', label: 'Doctorat' }
];

export const FILIERES = [
  { value: 'informatique', label: 'Informatique' },
  { value: 'commerce', label: 'Commerce' },
  { value: 'marketing', label: 'Marketing' },
  { value: 'finance', label: 'Finance' },
  { value: 'rh', label: 'Ressources Humaines' },
  { value: 'design', label: 'Design' },
  { value: 'ingenierie', label: 'Ingénierie' },
  { value: 'communication', label: 'Communication' },
  { value: 'juridique', label: 'Juridique' },
  { value: 'autre', label: 'Autre' }
];

export const SECTEURS_ENTREPRISE = [
  { value: 'technologie', label: 'Technologie' },
  { value: 'finance', label: 'Finance' },
  { value: 'sante', label: 'Santé' },
  { value: 'education', label: 'Éducation' },
  { value: 'retail', label: 'Commerce de détail' },
  { value: 'automobile', label: 'Automobile' },
  { value: 'immobilier', label: 'Immobilier' },
  { value: 'media', label: 'Médias' },
  { value: 'consulting', label: 'Conseil' },
  { value: 'industrie', label: 'Industrie' },
  { value: 'autre', label: 'Autre' }
];