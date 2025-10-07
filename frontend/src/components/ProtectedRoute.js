 // src/components/ProtectedRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const ProtectedRoute = ({ children, role }) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (role && user?.role !== role) {
    // Rediriger vers le dashboard approprié selon le rôle
    const dashboardRoutes = {
      etudiant: '/etudiant/dashboard',
      entreprise: '/entreprise/dashboard',
      admin: '/admin/dashboard'
    };
    
    return <Navigate to={dashboardRoutes[user.role] || '/login'} replace />;
  }

  return children;
};

export default ProtectedRoute;