import { Link } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";

function LandingPage() {
  const {
    isAuthenticated,
    user,
  } = useAuth();

  return (
    <main>
      <section className="landing-hero">
        <div className="landing-text">
          <p className="hero-label">
            WELCOME TO CF BLOG
          </p>

          <h1>
            Learn, build, and grow through
            technology.
          </h1>

          <p className="landing-description">
            Explore my journey through React,
            web development, programming,
            cybersecurity, and personal growth.
          </p>

          <div className="landing-buttons">
            {isAuthenticated ? (
              <>
                <Link
                  className="yellow-button"
                  to="/posts"
                >
                  Explore Blog
                </Link>

                <p className="welcome-message">
                  Welcome back, {user.username}!
                </p>
              </>
            ) : (
              <>
                <Link
                  className="yellow-button"
                  to="/login"
                >
                  Login
                </Link>

                <Link
                  className="outline-button"
                  to="/posts"
                >
                  Explore Blog
                </Link>
              </>
            )}
          </div>
        </div>

        <article className="landing-card">
          <div className="code-icon">
            {"</>"}
          </div>

          <h2>
            React Development Blog
          </h2>

          <p>
            Read unique articles, view full
            posts, and join the discussion after
            logging in.
          </p>

          <div className="technology-tags">
            <span>React Router</span>
            <span>useContext</span>
            <span>Responsive CSS</span>
          </div>
        </article>
      </section>

      <section className="feature-grid">
        <article>
          <h2>Explore Articles</h2>

          <p>
            Read posts about React,
            development, technology, and
            career goals.
          </p>
        </article>

        <article>
          <h2>Join the Discussion</h2>

          <p>
            Logged-in users can submit comments
            using their account username.
          </p>
        </article>

        <article>
          <h2>Build Your Skills</h2>

          <p>
            Follow my progress as I learn
            programming and cybersecurity.
          </p>
        </article>
      </section>
    </main>
  );
}

export default LandingPage;
