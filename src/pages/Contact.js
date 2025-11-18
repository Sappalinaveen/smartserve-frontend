// frontend/src/pages/Contact.js
import React from "react";

export default function Contact() {
  return (
    <div className="container" style={{ padding: "3rem 0" }}>
      <h2>Contact Us</h2>
      <p style={{ color: "#b6dffd", marginTop: 8 }}>
        Have questions or need support? Get in touch with us.
      </p>

      <form style={{ maxWidth: 480, marginTop: 20 }}>
        <label className="form-field">
          <div>Name</div>
          <input placeholder="Your name" />
        </label>
        <label className="form-field">
          <div>Email</div>
          <input placeholder="your@email.com" />
        </label>
        <label className="form-field">
          <div>Message</div>
          <textarea rows="4" placeholder="Type your message here..." />
        </label>

        <button type="button" className="btn btn-primary">
          Send Message
        </button>
      </form>
    </div>
  );
}
