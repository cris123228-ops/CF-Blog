import { useState } from "react";

import {
  Navigate,
  useLocation,
  useNavigate,
} from "react-router";

import { useAuth } from "../context/AuthContext.jsx";

function LoginPage() {
  const {
    isAuthenticated,
    login,
  } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const destination =
    location.state?.from || "/posts";

  function handleSubmit(event) {
    event.preventDefault();

    if (!username.trim() || !password) {
      setError(
        "Please enter your username and password."
      );

      return;
    }

    const result = login(
      username,
      password
    );

    if (!result.success) {
      setError(result.message);
      return;
    }

    navigate(destination, {
      replace: true,
    });
  }

  if (isAuthenticated) {
    return (
      <Navigate
        to="/posts"
        replace
      />
    );
  }

  return (
    <main className="login-page">
      <section className="login-information">
        <p className="section-label">
          MEMBER LOGIN
        </p>

        <h1>Welcome back.</h1>

        <p>
          Log in to access the blog and
          participate in the comments section.
        </p>

        <div className="demo-box">
          <h2>Demo Account</h2>

          <p>
            <strong>Username:</strong>{" "}
            cristian
          </p>

          <p>
            <strong>Password:</strong>{" "}
            react123
          </p>
        </div>
      </section>

      <form
        className="login-form"
        onSubmit={handleSubmit}
      >
        <h2>Login</h2>

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        <div className="form-group">
          <label htmlFor="username">
            Username
          </label>

          <input
            id="username"
            type="text"
            value={username}
            onChange={(event) => {
              setUsername(
                event.target.value
              );

              setError("");
            }}
            placeholder="Enter your username"
            autoComplete="username"
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">
            Password
          </label>

          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => {
              setPassword(
                event.target.value
              );

              setError("");
            }}
            placeholder="Enter your password"
            autoComplete="current-password"
          />
        </div>

        <button
          className="login-submit"
          type="submit"
        >
          Login
        </button>
      </form>
    </main>
  );
}

export default LoginPage;