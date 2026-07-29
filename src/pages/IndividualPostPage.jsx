import { useState } from "react";

import {
  Link,
  useParams,
} from "react-router";

import CommentForm from "../components/CommentForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import blogPosts from "../data/blogPosts.js";

function IndividualPostPage() {
  const { postId } = useParams();

  const { isAuthenticated } =
    useAuth();

  const [comments, setComments] =
    useState([]);

  const post = blogPosts.find(
    (currentPost) =>
      currentPost.id === Number(postId)
  );

  function addComment(newComment) {
    setComments((currentComments) => [
      ...currentComments,
      newComment,
    ]);
  }

  if (!post) {
    return (
      <main className="standard-page">
        <section className="full-post">
          <h1>Post Not Found</h1>

          <p>
            The requested blog post does not
            exist.
          </p>

          <Link
            className="primary-button"
            to="/posts"
          >
            Return to Blog Posts
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="standard-page">
      <Link
        className="back-link"
        to="/posts"
      >
        ← Back to Blog Posts
      </Link>

      <article className="full-post">
        <p className="section-label">
          FULL ARTICLE
        </p>

        <h1>{post.title}</h1>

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

        <div className="post-content">
          {post.content.map(
            (paragraph, index) => (
              <p key={index}>
                {paragraph}
              </p>
            )
          )}
        </div>

        <section className="comments-section">
          {isAuthenticated ? (
            <CommentForm
              onAddComment={addComment}
            />
          ) : (
            <div className="login-required">
              <h2>
                Join the conversation
              </h2>

              <p>
                You must be logged in to
                leave a comment.
              </p>

              <Link
                className="primary-button"
                to="/login"
              >
                Login to Comment
              </Link>
            </div>
          )}

          <div className="comments-list">
            <h2>Comments</h2>

            {comments.length === 0 ? (
              <p className="no-comments">
                No comments yet. Be the first
                to comment!
              </p>
            ) : (
              comments.map((comment) => (
                <article
                  className="comment"
                  key={comment.id}
                >
                  <div className="comment-avatar">
                    {comment.name
                      .charAt(0)
                      .toUpperCase()}
                  </div>

                  <div>
                    <h3>
                      {comment.name}
                    </h3>

                    <p>
                      {comment.text}
                    </p>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>
      </article>
    </main>
  );
}

export default IndividualPostPage;