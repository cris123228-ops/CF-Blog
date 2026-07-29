import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

function CommentForm({ onAddComment }) {
  const { user } = useAuth();

  const [comment, setComment] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const cleanComment = comment.trim();

    if (!cleanComment) {
      setError(
        "Please write a comment before submitting."
      );

      return;
    }

    onAddComment({
      id: Date.now(),
      name: user.username,
      text: cleanComment,
    });

    setComment("");
    setError("");
  }

  return (
    <form
      className="comment-form"
      onSubmit={handleSubmit}
    >
      <h2>Leave a Comment</h2>

      <p className="commenting-as">
        Commenting as{" "}
        <strong>{user.username}</strong>
      </p>

      {error && (
        <p className="error-message">
          {error}
        </p>
      )}

      <label htmlFor="comment">
        Comment
      </label>

      <textarea
        id="comment"
        value={comment}
        onChange={(event) => {
          setComment(event.target.value);
          setError("");
        }}
        placeholder="Write your comment here..."
        rows="5"
        maxLength="500"
      />

      <div className="comment-form-bottom">
        <span>{comment.length}/500</span>

        <button
          className="primary-button"
          type="submit"
        >
          Submit Comment
        </button>
      </div>
    </form>
  );
}

export default CommentForm;