import { Link } from "react-router";

function BlogPostCard({ post }) {
  return (
    <article className="post-card">
      <p className="section-label">
        BLOG ARTICLE
      </p>

      <h2>{post.title}</h2>

      <p className="post-summary">
        {post.summary}
      </p>

      <div className="post-details">
        <p>
          <strong>Author:</strong>{" "}
          {post.author}
        </p>

        <p>
          <strong>Published:</strong>{" "}
          {post.date}
        </p>
      </div>

      <Link
        className="primary-button"
        to={`/posts/${post.id}`}
      >
        Read Full Post
      </Link>
    </article>
  );
}

export default BlogPostCard;
