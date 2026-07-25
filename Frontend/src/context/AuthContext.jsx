import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(true);

  // Load logged in user
  useEffect(() => {
    const savedUser = localStorage.getItem("stayease_user");
    const savedToken = localStorage.getItem("stayease_token");

    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
      setToken(savedToken);
    }

    setLoading(false);
  }, []);

  // Register
  const register = async (payload) => {
    let users = JSON.parse(localStorage.getItem("stayease_users")) || [];

    const alreadyExists = users.find(
      (u) => u.email.toLowerCase() === payload.email.toLowerCase()
    );

    if (alreadyExists) {
      throw new Error("Email already registered");
    }

    const newUser = {
      id: Date.now(),
      name: payload.name,
      email: payload.email,
      password: payload.password,

      // admin@stayease.com = Admin
      role:
        payload.email.toLowerCase() === "admin@stayease.com"
          ? "ADMIN"
          : "USER",
    };

    users.push(newUser);

    localStorage.setItem("stayease_users", JSON.stringify(users));

    const demoToken =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9." +
      btoa(newUser.email) +
      "." +
      Date.now();

    localStorage.setItem("stayease_token", demoToken);
    localStorage.setItem("stayease_user", JSON.stringify(newUser));

    setUser(newUser);
    setToken(demoToken);

    return {
      token: demoToken,
      user: newUser,
    };
  };

  // Login
  const login = async (credentials) => {
    const users = JSON.parse(localStorage.getItem("stayease_users")) || [];

    const foundUser = users.find(
      (u) =>
        u.email.toLowerCase() === credentials.email.toLowerCase() &&
        u.password === credentials.password
    );

    if (!foundUser) {
      throw new Error("Invalid email or password");
    }

    const demoToken =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9." +
      btoa(foundUser.email) +
      "." +
      Date.now();

    localStorage.setItem("stayease_token", demoToken);
    localStorage.setItem("stayease_user", JSON.stringify(foundUser));

    setUser(foundUser);
    setToken(demoToken);

    return {
      token: demoToken,
      user: foundUser,
    };
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("stayease_token");
    localStorage.removeItem("stayease_user");

    setUser(null);
    setToken("");
  };

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      login,
      register,
      logout,
    }),
    [user, token, loading]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}