import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import api from "../services/api";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(() => {
    try {
      const savedAdmin = localStorage.getItem("royal-dine-admin");
      return savedAdmin ? JSON.parse(savedAdmin) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(
    () => localStorage.getItem("royal-dine-token") || "",
  );

  const [loading, setLoading] = useState(false);

  const login = useCallback(async (email, password) => {
    const response = await api.post("/auth/login", {
      email,
      password,
    });

    const { token: newToken, admin: adminData } = response.data;

    localStorage.setItem("royal-dine-token", newToken);
    localStorage.setItem("royal-dine-admin", JSON.stringify(adminData));

    setToken(newToken);
    setAdmin(adminData);

    return adminData;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("royal-dine-token");
    localStorage.removeItem("royal-dine-admin");

    setToken("");
    setAdmin(null);
  }, []);

  useEffect(() => {
    if (token) {
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
    } else {
      delete api.defaults.headers.common.Authorization;
    }
  }, [token]);

  useEffect(() => {
    const interceptorId = api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401 && token) {
          logout();
        }

        return Promise.reject(error);
      },
    );

    return () => api.interceptors.response.eject(interceptorId);
  }, [logout, token]);

  const value = useMemo(
    () => ({
      admin,
      token,
      loading,
      setLoading,
      isAuthenticated: Boolean(admin && token),
      login,
      logout,
    }),
    [admin, token, loading, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
