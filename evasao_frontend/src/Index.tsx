import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../src/components/AuthContext/AuthContext';
import Home from './Pages/Home/Home';
import LoginPage from './Pages/Login/LoginPage';
import AppPage from './App'; // ou Dashboard
import SobrePage from '../src/Pages/SobreNos/SobrePage';
import ContatoPage from '../src/Pages/FaleConosco/ContatoPage';

const Index: React.FC = () => {
  const { logado, login } = useAuth();

  return (
    <Routes>
      {/* Página Inicial */}
      <Route path="/" element={<Home />} />

      {/* Página de Login */}
      <Route path="/login" element={<LoginPage onLogin={login} />} />

      {/* Página Sobre Nós */}
      <Route path="/sobre" element={<SobrePage />} />

      {/* Página Fale Conosco */}
      <Route path="/contato" element={<ContatoPage />} />

      {/* Rota Protegida */}
      <Route
        path="/app"
        element={logado ? <AppPage /> : <Navigate to="/login" />}
      />

      {/* Redirecionamento de rotas inválidas */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default Index;
