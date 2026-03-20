import { createContext, useContext, useState, useEffect } from 'react';
import { mockUsers } from '../data/dashboardData';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('kidzee_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('kidzee_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('kidzee_user');
    }
  }, [user]);

  const login = (email, password) => {
    const found = mockUsers.find(u => u.email === email && u.password === password);
    if (found) {
      const { password: _, ...userData } = found;
      setUser(userData);
      return { success: true, role: found.role };
    }
    return { success: false, error: 'Invalid email or password' };
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
