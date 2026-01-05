import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../utils/api";
import { getUser, setUser as storeUser, clearUser } from "../utils/auth";

const AuthContext = createContext();

const applyTheme = (theme) => {
  const root = document.documentElement;
  root.classList.remove("light", "dark");

  if (theme === "system") {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.classList.add(prefersDark ? "dark" : "light");
  } else {
    root.classList.add(theme);
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Initialize auth state on mount
  useEffect(() => {
    const initializeAuth = () => {
      try {
        const storedUser = getUser();
        const storedToken = localStorage.getItem("token");
        
        if (storedUser && storedToken) {
          setUser(storedUser);
          setToken(storedToken);
          applyTheme(storedUser.theme || "system");
        } else {
          // Clear any partial auth state
          clearUser();
          localStorage.removeItem("token");
          applyTheme("system");
        }
      } catch (error) {
        console.error("Error initializing auth:", error);
        clearUser();
        localStorage.removeItem("token");
        applyTheme("system");
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // Apply theme when user changes
  useEffect(() => {
    if (user?.theme) {
      applyTheme(user.theme);
    }
  }, [user?.theme]);

  // Listen for system theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => {
      if (!user?.theme || user.theme === "system") {
        applyTheme("system");
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [user?.theme]);

  const login = async (credentials) => {
    try {
      const response = await loginUser(credentials);
      
      if (!response.token || !response.user) {
        throw new Error("Invalid response from server");
      }

      localStorage.setItem("token", response.token);
      setToken(response.token);
      storeUser(response.user);
      setUser(response.user);
      
      // Apply user's preferred theme
      applyTheme(response.user.theme || "system");
      
      navigate("/dashboard");
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    clearUser();
    setUser(null);
    setToken(null);
    applyTheme("system");
    navigate("/login");
  };

  const updateUser = (updatedUser) => {
    setUser(updatedUser);
    storeUser(updatedUser);
    applyTheme(updatedUser.theme || "system");
  };

  const value = {
    user,
    token,
    loading,
    login,
    logout,
    setUser: updateUser,
    applyTheme
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
