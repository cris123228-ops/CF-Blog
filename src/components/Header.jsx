import { Link } from "react-router-dom";

function Header({ isAuthenticated, user }) {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <h1 className="logo">CF Blog</h1>
        <nav>
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            {isAuthenticated && <li><Link to="/blog">Posts</Link></li>}
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
            {!isAuthenticated ? (
              <li><Link to="/login">Login</Link></li>
            ) : (
              <li className="welcome-user">Hi, {user?.username}</li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
