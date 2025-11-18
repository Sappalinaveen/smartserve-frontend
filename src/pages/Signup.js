import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { saveAuth } from "../utils/auth";

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000";

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    if (!form.name || !form.email || !form.password) {
      setMsg("Please fill name, email, and password.");
      return;
    }
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setMsg(data.message || "Signup failed");
      } else {
        // save token
        saveAuth(data.token, data.user);
        navigate("/");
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
      <h2>Create an account</h2>
      <p style={{ color: "#b6dffd", maxWidth: 560, margin: "6px auto 18px" }}>
        Create an account (real server-side auth).
      </p>

      <form onSubmit={handleSubmit} style={{ maxWidth: 480, margin: "0 auto" }}>
        <label className="form-field"><div>Name *</div><input name="name" value={form.name} onChange={handleChange} /></label>
        <label className="form-field"><div>Email *</div><input name="email" value={form.email} onChange={handleChange} /></label>
        <label className="form-field"><div>Password *</div><input name="password" type="password" value={form.password} onChange={handleChange} /></label>

        <div style={{ display: "flex", justifyContent: "center", gap: 10 }}>
          <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? "Creating..." : "Sign Up"}</button>
        </div>

        {msg && <p style={{ marginTop: 12 }}>{msg}</p>}
      </form>
    </div>
  );
}
