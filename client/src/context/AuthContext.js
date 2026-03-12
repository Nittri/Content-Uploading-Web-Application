import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

 useEffect(() => {
  const token = localStorage.getItem("token");
  if (!token) return;

 const fetchUser = async () => {
  try {
    const res = await fetch("http://localhost:5000/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (res.ok) {
      const { user: userData } = await res.json();
      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));
    }
  } catch (err) {
    console.error("Auth load error:", err);
  }
};

  fetchUser();
}, []);


  const login = (userData, token) => {
    console.log('Logging in with:', userData, token);
    setUser(userData);
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
