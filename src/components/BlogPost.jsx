import { useState } from "react";
import CommentSection from "./CommentSection";

function BlogPost({ post, isAuthenticated }) {
  const [likes, setLikes] = useState(0);

  return (
    <article className="post-card">
      <h3>{post.title}</h3>
      <p className="post-content">{post.content}</p>

      <div className="post-meta">
        <p><strong>Author:</strong> {post.author}</p>
        <p><strong>Published:</strong> {post.date}</p>
      </div>

      <button className="like-btn" onClick={() => setLikes((prev) => prev + 1)}>
        ♥ Like ({likes})
      </button>

      <CommentSection
        comments={post.comments || []}
        isAuthenticated={isAuthenticated}
      />
    </article>
  );
}

export default BlogPost;
