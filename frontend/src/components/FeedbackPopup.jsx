import { useState } from "react";
import { submitFeedback } from "../api";
import "./FeedbackPopup.css";

const LABELS = ["", "Poor", "Fair", "Good", "Very Good", "Excellent"];

export default function FeedbackPopup({ user, onClose }) {
  const [rating, setRating]     = useState(0);
  const [hovered, setHovered]   = useState(0);
  const [comments, setComments] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError]       = useState("");
  const [success, setSuccess]   = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!rating) { setError("Please select a star rating."); return; }
    if (!comments.trim()) { setError("Please write a comment."); return; }
    setSubmitting(true);
    setError("");
    try {
      await submitFeedback({
        user_id: user?.user_id || user?._id,
        rating,
        comments: comments.trim(),
      });
      setSuccess(true);
    } catch (err) {
      setError(err.message || "Failed to submit. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fb-overlay" onClick={onClose}>
      <div className="fb-modal" onClick={e => e.stopPropagation()}>

        {success ? (
          <div className="fb-success">
            <div className="fb-success-icon">🎉</div>
            <h3>Thank you for your feedback!</h3>
            <p>Your response helps us improve RefuGuide for everyone.</p>
            <button className="fb-btn-primary" onClick={onClose}>Close</button>
          </div>
        ) : (
          <>
            <button className="fb-close" onClick={onClose}>✕</button>

            <div className="fb-header">
              <div className="fb-header-icon">💬</div>
              <h2>Share Your Feedback</h2>
              <p>How was your experience with RefuGuide?</p>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Stars */}
              <div className="fb-stars-wrap">
                <div className="fb-stars">
                  {[1, 2, 3, 4, 5].map(n => (
                    <button
                      key={n}
                      type="button"
                      className={`fb-star ${n <= (hovered || rating) ? "fb-star-filled" : ""}`}
                      onMouseEnter={() => setHovered(n)}
                      onMouseLeave={() => setHovered(0)}
                      onClick={() => { setRating(n); setError(""); }}
                    >
                      ★
                    </button>
                  ))}
                </div>
                <div className="fb-rating-label">
                  {LABELS[hovered || rating] || "Select a rating"}
                </div>
              </div>

              {/* Comment */}
              <div className="fb-field">
                <label>Your Comment</label>
                <textarea
                  value={comments}
                  onChange={e => setComments(e.target.value)}
                  placeholder="Tell us what you think — what helped you, what could be better…"
                  rows={4}
                  className="fb-textarea"
                />
              </div>

              {error && <div className="fb-error">{error}</div>}

              <button type="submit" className="fb-btn-primary" disabled={submitting}>
                {submitting ? "Submitting…" : "Submit Feedback"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
