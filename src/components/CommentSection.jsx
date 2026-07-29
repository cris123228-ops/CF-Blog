import { useState } from "react";

function CommentSection({ comments, isAuthenticated }) {
  const [commentInput, setCommentInput] = useState("");
  const [latestComment, setLatestComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    setLatestComment(commentInput.trim());
    setCommentInput("");
  };

  return (
    <section className="comment-section">
      <h4>Comments</h4>

      {isAuthenticated ? (
        <>
          <form onSubmit={handleSubmit}>
            <label>Add a comment</label>
            <textarea
              rows="3"
              placeholder="Write your comment here..."
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value)}
            />
            <button type="submit">Submit Comment</button>
          </form>

          {latestComment && (
            <p className="latest-comment">
              <strong>Your latest comment:</strong> {latestComment}
            </p>
          )}
        </>
      ) : (
        <p className="auth-msg">Please log in to add a comment.</p>
      )}

      <h5>Existing Comments</h5>
      <ul>
        {comments.map((comment, idx) => (
          <li key={idx}>{comment}</li>
        ))}
      </ul>
    </section>
  );
}

export default CommentSection;

