// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import EtudiantDashboard from './pages/Etudiant/EtudiantDashboard';
import MesDemandes from './pages/Etudiant/MesDemandes';
import DemandeStage from './pages/Etudiant/DemandeStage';
import EntrepriseDashboard from './pages/Entreprise/EntrepriseDashboard';
import CandidaturesEntreprise from './pages/Entreprise/CandidaturesEntreprise';
import CreerStage from './pages/Entreprise/CreerStage';
import AdminDashboard from './pages/Admin/AdminDashboard';
import GestionUtilisateurs from './pages/Admin/GestionUtilisateurs';
import Statistiques from './pages/Admin/Statistiques';
import './App.css';
import MesOffres from './pages/Entreprise/MesOffres';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <main className="main-content">
            <Routes>
              {/* Routes publiques */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Routes protégées - Étudiant */}
              <Route 
                path="/etudiant/dashboard" 
                element={
                  <ProtectedRoute role="etudiant">
                    <EtudiantDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/etudiant/mes-demandes" 
                element={
                  <ProtectedRoute role="etudiant">
                    <MesDemandes />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/etudiant/demande-stage" 
                element={
                  <ProtectedRoute role="etudiant">
                    <DemandeStage />
                  </ProtectedRoute>
                } 
              />
              
              {/* Routes protégées - Entreprise */}
              <Route 
                path="/entreprise/dashboard" 
                element={
                  <ProtectedRoute role="entreprise">
                    <EntrepriseDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/entreprise/candidatures" 
                element={
                  <ProtectedRoute role="entreprise">
                    <CandidaturesEntreprise />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/entreprise/creer-stage" 
                element={
                  <ProtectedRoute role="entreprise">
                    <CreerStage />
                  </ProtectedRoute>
                } 
              />
<Route 
  path="/entreprise/mes-offres" 
  element={
    <ProtectedRoute role="entreprise">
      <MesOffres />
    </ProtectedRoute>
  } 
/>
<Route 
  path="/entreprise/modifier-stage/:id" 
  element={
    <ProtectedRoute role="entreprise">
      <CreerStage />
    </ProtectedRoute>
  }
/>
              {/* Routes protégées - Admin */}
              <Route 
                path="/admin/dashboard" 
                element={
                  <ProtectedRoute role="admin">
                    <AdminDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin/utilisateurs" 
                element={
                  <ProtectedRoute role="admin">
                    <GestionUtilisateurs />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin/statistiques" 
                element={
                  <ProtectedRoute role="admin">
                    <Statistiques />
                  </ProtectedRoute>
                } 
              />
              
              {/* Redirection par défaut */}
              <Route path="/" element={<Navigate to="/login" />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;