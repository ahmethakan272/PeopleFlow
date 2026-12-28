import { createContext, useContext, useState, useEffect } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

// JWT içindeki bilgileri okur.
const decodeToken = (token) => {
  try {
    const payloadPart = token.split(".")[1];

    if (!payloadPart) {
      throw new Error("Invalid JWT token");
    }

    const base64 = payloadPart
      .replace(/-/g, "+")
      .replace(/_/g, "/");

    const decoded = atob(
      base64.padEnd(Math.ceil(base64.length / 4) * 4, "=")
    );

    return JSON.parse(decoded);
  } catch {
    throw new Error("Invalid JWT token");
  }
};

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(
    () => localStorage.getItem("token")
  );

  const [user, setUser] = useState(null);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);

  // Token bilgilerini kontrol eder.
  useEffect(() => {
    if (!token) {
      setUser(null);
      setRoles([]);
      setLoading(false);
      return;
    }

    try {
      const payload = decodeToken(token);

      if (payload.exp && payload.exp * 1000 <= Date.now()) {
        throw new Error("Token expired");
      }

      const userRoles = payload.roles;

      if (!Array.isArray(userRoles) || userRoles.length === 0) {
        throw new Error("User roles not found");
      }

      if (payload.userId == null) {
        throw new Error("User ID not found in token");
      }

      setUser({
        id: payload.userId,
        userId: payload.userId,
        username: payload.sub,
      });

      setRoles(userRoles);
    } catch {
      logout();
    } finally {
      setLoading(false);
    }
  }, [token]);

  // Giriş işlemi
  const login = async (username, password) => {
    const response = await api.post("/auth/login", {
      username,
      password,
    });

    const newToken = response.data.token;

    if (!newToken) {
      throw new Error("Login response did not contain a token.");
    }

    const payload = decodeToken(newToken);

    if (!Array.isArray(payload.roles) || payload.roles.length === 0) {
      throw new Error("User roles could not be found in the token.");
    }

    if (payload.userId == null) {
      throw new Error("User ID could not be found in the token.");
    }

    if (payload.exp && payload.exp * 1000 <= Date.now()) {
      throw new Error("Received token is already expired.");
    }

    localStorage.setItem("token", newToken);

    setToken(newToken);
    setUser({
      id: payload.userId,
      userId: payload.userId,
      username: payload.sub,
    });
    setRoles(payload.roles);

    return payload.roles;
  };

  // Çıkış işlemi
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("roles");

    setToken(null);
    setUser(null);
    setRoles([]);
    setLoading(false);
  };

  const isAuthenticated = Boolean(token && user);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        roles,
        loading,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Context bilgilerine erişim
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
};