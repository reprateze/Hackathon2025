import { createContext, useContext, useState, useEffect } from 'react';

interface AuthContextProps {
  logado: boolean;
  login: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [logado, setLogado] = useState(false);

  useEffect(() => {
    const lembrar = localStorage.getItem('lembrar');
    if (lembrar === 'true') {
      setLogado(true);
    }
  }, []);

  const login = () => {
    localStorage.setItem('lembrar', 'true');
    setLogado(true);
  };

  const logout = () => {
    localStorage.removeItem('lembrar');
    setLogado(false);
  };

  return (
    <AuthContext.Provider value={{ logado, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth deve estar dentro de um AuthProvider');
  }
  return context;
};
