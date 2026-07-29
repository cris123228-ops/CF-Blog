import BlogPostCard from "../components/BlogPostCard.jsx";
import blogPosts from "../data/blogPosts.js";

function BlogPostsPage() {
  return (
    <main>
      <section className="page-heading">
        <p className="section-label">
          LATEST ARTICLES
        </p>

        <h1>Blog Posts</h1>

        <p>
          Explore articles about React,
          development, technology, and
          personal growth.
        </p>
      </section>

      <section className="posts-section">
        <div className="posts-list">
          {blogPosts.map((post) => (
            <BlogPostCard
              key={post.id}
              post={post}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default BlogPostsPage;