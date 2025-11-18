// frontend/src/pages/Login.js
import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { saveAuth } from "../utils/auth";

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectPath = location.state && location.state.redirect ? location.state.redirect : "/";

  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    if (!form.email || !form.password) { setMsg("Enter email and password"); return; }

    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) {
        setMsg(data.message || "Login failed");
      } else {
        // save token & user
        saveAuth(data.token, data.user);
        // navigate to redirect path (from state) or home
        navigate(redirectPath);
      }
    } catch (err) {
      console.error(err);
      setMsg("Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: "3rem 0", textAlign: "center" }}>
      <h2>Sign in</h2>
      <p style={{ color: "#b6dffd", maxWidth: 560, margin: "6px auto 18px" }}>
        Sign in with your account. After sign in you'll be redirected back to where you started.
      </p>

      <form onSubmit={handleSubmit} style={{ maxWidth: 420, margin: "0 auto" }}>
        <label className="form-field"><div>Email</div><input name="email" value={form.email} onChange={handleChange} /></label>
        <label className="form-field"><div>Password</div><input name="password" type="password" value={form.password} onChange={handleChange} /></label>

        <div style={{ display: "flex", justifyContent: "center", gap: 10 }}>
          <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? "Signing..." : "Sign In"}</button>
        </div>

        {msg && <p style={{ marginTop: 12 }}>{msg}</p>}
      </form>
    </div>
  );
}
