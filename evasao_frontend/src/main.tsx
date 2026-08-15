import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';
import { HashRouter } from 'react-router-dom'; // Troquei aqui
import './index.css';
import Index from './Index'; // O controlador de rotas e login
import { AuthProvider } from './components/AuthContext/AuthContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <HashRouter> {/* Troquei aqui */}
        <Index />
      </HashRouter>
    </AuthProvider>
  </StrictMode>
);
