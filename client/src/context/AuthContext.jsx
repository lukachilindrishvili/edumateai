import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('edumate_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('edumate_token'));
  const [loading, setLoading] = useState(Boolean(token));

  useEffect(() => {
    const verifyUser = async () => {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const { data } = await api.get('/auth/me');
        setUser(data.data);
        localStorage.setItem('edumate_user', JSON.stringify(data.data));
      } catch {
        setToken(null);
        setUser(null);
        localStorage.removeItem('edumate_token');
        localStorage.removeItem('edumate_user');
      } finally {
        setLoading(false);
      }
    };
    verifyUser();
  }, [token]);

  const saveSession = (authData) => {
    const { token: newToken, ...userData } = authData;
    localStorage.setItem('edumate_token', newToken);
    localStorage.setItem('edumate_user', JSON.stringify(userData));
    setToken(newToken);
    setUser(userData);
  };

  const login = async (credentials) => {
    const { data } = await api.post('/auth/login', credentials);
    saveSession(data.data);
    return data.data;
  };

  const register = async (payload) => {
    const { data } = await api.post('/auth/register', payload);
    saveSession(data.data);
    return data.data;
  };

  const logout = () => {
    localStorage.removeItem('edumate_token');
    localStorage.removeItem('edumate_user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
};
