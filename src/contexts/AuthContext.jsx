import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verificar se há um usuário salvo no localStorage
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Simulação de login - Em produção, isso seria uma chamada à API
    const mockUsers = [
      {
        id: '1',
        email: 'vendedor@maiscapinhas.com',
        nome: 'João Vendedor',
        role: 'vendedor',
        loja: 'Loja Centro',
      },
      {
        id: '2',
        email: 'gerente@maiscapinhas.com',
        nome: 'Maria Gerente',
        role: 'gerente_geral',
        loja: 'Todas',
      },
      {
        id: '3',
        email: 'admin@maiscapinhas.com',
        nome: 'Carlos Admin',
        role: 'administrativo',
        loja: 'Todas',
      },
    ];

    const foundUser = mockUsers.find((u) => u.email === email);
    if (foundUser && password === '123456') {
      setUser(foundUser);
      localStorage.setItem('user', JSON.stringify(foundUser));
      return { success: true };
    }
    return { success: false, error: 'Credenciais inválidas' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const value = {
    user,
    loading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

