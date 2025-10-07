 
// src/hooks/useApi.js
import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';

/**
 * Hook personnalisé pour gérer les appels API avec loading/error
 * @param {string} url - URL de l'API
 * @param {object} options - Options de configuration
 * @returns {object} { data, loading, error, refetch }
 */
export const useApi = (url, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const {
    method = 'GET',
    immediate = true,
    onSuccess,
    onError,
    dependencies = []
  } = options;

  const fetchData = useCallback(async (customUrl = url, customOptions = {}) => {
    try {
      setLoading(true);
      setError(null);

      const response = await api({
        url: customUrl,
        method,
        ...customOptions
      });

      setData(response.data);
      
      if (onSuccess) {
        onSuccess(response.data);
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Une erreur est survenue';
      setError(errorMessage);
      
      if (onError) {
        onError(err);
      }
    } finally {
      setLoading(false);
    }
  }, [url, method, onSuccess, onError]);

  useEffect(() => {
    if (immediate && url) {
      fetchData();
    }
  }, [immediate, fetchData, ...dependencies]);

  const refetch = useCallback((customUrl, customOptions) => {
    return fetchData(customUrl, customOptions);
  }, [fetchData]);

  return { data, loading, error, refetch };
};

/**
 * Hook pour gérer les mutations (POST, PUT, DELETE)
 * @param {object} options - Options de configuration
 * @returns {object} { mutate, loading, error, data }
 */
export const useMutation = (options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { onSuccess, onError } = options;

  const mutate = useCallback(async (url, requestOptions = {}) => {
    try {
      setLoading(true);
      setError(null);

      const response = await api({
        url,
        method: 'POST',
        ...requestOptions
      });

      setData(response.data);
      
      if (onSuccess) {
        onSuccess(response.data);
      }

      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Une erreur est survenue';
      setError(errorMessage);
      
      if (onError) {
        onError(err);
      }
      
      throw err;
    } finally {
      setLoading(false);
    }
  }, [onSuccess, onError]);

  return { mutate, loading, error, data };
};

/**
 * Hook pour gérer une liste avec pagination
 * @param {string} url - URL de base
 * @param {object} options - Options de configuration
 * @returns {object} État et fonctions de gestion de la liste
 */
export const useApiList = (url, options = {}) => {
  const [items, setItems] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const {
    pageSize = 10,
    filters = {},
    onSuccess,
    onError
  } = options;

  const fetchItems = useCallback(async (page = currentPage, newFilters = filters) => {
    try {
      setLoading(true);
      setError(null);

      const params = {
        page,
        limit: pageSize,
        ...newFilters
      };

      const response = await api.get(url, { params });
      
      setItems(response.data.items || response.data.data || []);
      setTotalItems(response.data.total || response.data.count || 0);
      setCurrentPage(page);
      
      if (onSuccess) {
        onSuccess(response.data);
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Une erreur est survenue';
      setError(errorMessage);
      
      if (onError) {
        onError(err);
      }
    } finally {
      setLoading(false);
    }
  }, [url, pageSize, currentPage, filters, onSuccess, onError]);

  useEffect(() => {
    if (url) {
      fetchItems();
    }
  }, [fetchItems]);

  const addItem = useCallback((newItem) => {
    setItems(prevItems => [newItem, ...prevItems]);
    setTotalItems(prev => prev + 1);
  }, []);

  const updateItem = useCallback((itemId, updatedItem) => {
    setItems(prevItems => 
      prevItems.map(item => 
        item.id === itemId ? { ...item, ...updatedItem } : item
      )
    );
  }, []);

  const removeItem = useCallback((itemId) => {
    setItems(prevItems => prevItems.filter(item => item.id !== itemId));
    setTotalItems(prev => prev - 1);
  }, []);

  const goToPage = useCallback((page) => {
    fetchItems(page);
  }, [fetchItems]);

  const applyFilters = useCallback((newFilters) => {
    setCurrentPage(1);
    fetchItems(1, newFilters);
  }, [fetchItems]);

  const refresh = useCallback(() => {
    fetchItems(currentPage);
  }, [fetchItems, currentPage]);

  const totalPages = Math.ceil(totalItems / pageSize);

  return {
    items,
    totalItems,
    currentPage,
    totalPages,
    loading,
    error,
    addItem,
    updateItem,
    removeItem,
    goToPage,
    applyFilters,
    refresh
  };
};

/**
 * Hook pour gérer le cache des données API
 * @param {string} cacheKey - Clé unique pour le cache
 * @param {function} fetchFunction - Fonction pour récupérer les données
 * @param {object} options - Options de configuration
 * @returns {object} { data, loading, error, invalidate }
 */
export const useApiCache = (cacheKey, fetchFunction, options = {}) => {
  const [cache, setCache] = useState(() => {
    try {
      const cached = localStorage.getItem(`api_cache_${cacheKey}`);
      return cached ? JSON.parse(cached) : null;
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(!cache);
  const [error, setError] = useState(null);

  const { ttl = 5 * 60 * 1000, onSuccess, onError } = options; // TTL par défaut: 5 minutes

  const fetchData = useCallback(async (force = false) => {
    // Vérifier si les données en cache sont encore valides
    if (!force && cache && cache.timestamp && (Date.now() - cache.timestamp < ttl)) {
      setLoading(false);
      return cache.data;
    }

    try {
      setLoading(true);
      setError(null);

      const data = await fetchFunction();
      
      const cacheData = {
        data,
        timestamp: Date.now()
      };

      setCache(cacheData);
      localStorage.setItem(`api_cache_${cacheKey}`, JSON.stringify(cacheData));
      
      if (onSuccess) {
        onSuccess(data);
      }

      return data;
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Une erreur est survenue';
      setError(errorMessage);
      
      if (onError) {
        onError(err);
      }
      
      throw err;
    } finally {
      setLoading(false);
    }
  }, [cacheKey, fetchFunction, cache, ttl, onSuccess, onError]);

  const invalidate = useCallback(() => {
    setCache(null);
    localStorage.removeItem(`api_cache_${cacheKey}`);
    fetchData(true);
  }, [cacheKey, fetchData]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    data: cache?.data || null,
    loading,
    error,
    invalidate
  };
};