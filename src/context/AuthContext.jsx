import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

function loadSavedUser() {
  const savedUser = localStorage.getItem("cf-blog-user");

  if (!savedUser) {
    return null;
  }

  try {
    return JSON.parse(savedUser);
  } catch {
    localStorage.removeItem("cf-blog-user");
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadSavedUser);

  function login(username, password) {
    const cleanUsername = username.trim();

    if (
      cleanUsername.toLowerCase() === "cristian" &&
      password === "react123"
    ) {
      const loggedInUser = {
        username: cleanUsername,
      };

      setUser(loggedInUser);

      localStorage.setItem(
        "cf-blog-user",
        JSON.stringify(loggedInUser)
      );

      return {
        success: true,
      };
    }

    return {
      success: false,
      message: "The username or password is incorrect.",
    };
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("cf-blog-user");
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider."
    );
  }

  return context;
}