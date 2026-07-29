import { Link } from "react-router";

function NotFoundPage() {
  return (
    <main className="not-found-page">
      <p className="section-label">
        404 ERROR
      </p>

      <h1>Page Not Found</h1>

      <p>
        The page you requested does not
        exist.
      </p>

      <Link
        className="primary-button"
        to="/"
      >
        Return Home
      </Link>
    </main>
  );
}

export default NotFoundPage;