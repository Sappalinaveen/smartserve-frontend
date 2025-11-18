// frontend/src/pages/Feedback.js
import React, { useState } from "react";

export default function Feedback() {
  const [feedback, setFeedback] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!feedback.trim()) {
      setMessage("Please enter your feedback before submitting.");
      return;
    }
    setMessage("✅ Thank you for your feedback!");
    setFeedback("");
  };

  return (
    <div className="container" style={{ padding: "3rem 0" }}>
      <h2>Feedback</h2>
      <p style={{ color: "#b6dffd", marginTop: 8 }}>
        We value your feedback! Please share your experience with SmartServe.
      </p>

      <form onSubmit={handleSubmit} style={{ maxWidth: 500, marginTop: 20 }}>
        <textarea
          rows="5"
          placeholder="Type your feedback here..."
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          style={{ width: "100%", padding: "0.6rem 0.8rem", borderRadius: 6 }}
        />
        <button type="submit" className="btn btn-primary" style={{ marginTop: 12 }}>
          Submit Feedback
        </button>
      </form>

      {message && <p style={{ marginTop: 12 }}>{message}</p>}
    </div>
  );
}
