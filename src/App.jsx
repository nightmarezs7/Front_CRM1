import React from 'react';
import ReactDOM from 'react-dom/client';
import Login from './views/auth/Login';
import Signup from './views/auth/Signup';
import Dashboard from './views/dashboard/Dashboard';
import Products from './views/dashboard/components/header/components/navigation/components/inventory/Inventaires/Products';  // Importer la page Products
import Contacts from './views/dashboard/components/header/components/navigation/components/inventory/Clients/Contacts';  // Importer la page Contacts
import Profile from './views/dashboard/components/header/components/navigation/components/inventory/Parametres/Profile';  // Importer la page Profile
import Stock from './views/dashboard/components/header/components/navigation/components/inventory/Inventaires/Stock';
import Companies from './views/dashboard/components/header/components/navigation/components/inventory/Clients/Companies';
import Factures from './views/dashboard/components/header/components/navigation/components/inventory/Ventes/Factures';
import Commandes from './views/dashboard/components/header/components/navigation/components/inventory/Ventes/Commandes';
import Aide from './views/dashboard/components/header/components/navigation/components/inventory/Plus/Aide';
import TableBoard from './views/dashboard/components/header/components/navigation/components/inventory/Plus/raccourcies/TableBoard';
import Messagerie from './views/dashboard/components/header/components/navigation/components/inventory/Plus/raccourcies/Messageries';
import LandingPage from './views/LandingPage';
import { Routes, Route } from 'react-router-dom';
import './i18n';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path='/signup' element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/produits" element={<Products />} />  {/* Nouvelle route pour les produits */}
      <Route path="/contacts" element={<Contacts />} /> 
      <Route path="/profile" element={<Profile />} /> 
      <Route path="/stock" element={<Stock />} />
      <Route path="/entreprises" element={<Companies />} />  {/* Nouvelle route pour les entreprises */}
      <Route path="/factures" element={<Factures />} />  {/* Nouvelle route pour les factures */}
      <Route path="/commandes" element={<Commandes />} />  {/* Nouvelle route pour les commandes */}
      <Route path="/aide" element={<Aide />} />  {/* Nouvelle route pour l'aide */}
      <Route path="/messagerie" element={<Messagerie />} />  {/* Nouvelle route pour la messagerie */}
      <Route path="/tableboard" element={<TableBoard />} />  {/* Nouvelle route pour le tableau de bord */}
      {/* Route pour la déconnexion */}
      <Route path="/logout" element={<Login />} />
    </Routes>
  );
}

export default App;