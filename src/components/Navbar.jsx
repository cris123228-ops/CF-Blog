import {
  Link,
  NavLink,
  useNavigate,
} from "react-router";

import { useAuth } from "../context/AuthContext.jsx";

function Navbar() {
  const {
    user,
    isAuthenticated,
    logout,
  } = useAuth();

  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  function linkClass({ isActive }) {
    return isActive
      ? "nav-link active-link"
      : "nav-link";
  }

  return (
    <header className="site-header">
      <div className="navbar">
        <Link className="logo" to="/">
          CF Blog
        </Link>

        <nav className="nav-links">
          <NavLink
            to="/"
            end
            className={linkClass}
          >
            Home
          </NavLink>

          <NavLink
            to="/posts"
            className={linkClass}
          >
            Blog Posts
          </NavLink>

          <NavLink
            to="/contact"
            className={linkClass}
          >
            Contact
          </NavLink>

          {isAuthenticated ? (
            <div className="account-area">
              <span className="username">
                Hi, {user.username}
              </span>

              <button
                type="button"
                className="logout-button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              className="login-button"
              to="/login"
            >
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;