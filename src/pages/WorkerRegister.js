import React, { useState } from "react";

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000";

export default function WorkerRegister() {
  const [form, setForm] = useState({
    name: "",
    contact: "",
    timing: "",
    serviceName: "",
    charges: "",
    address: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    if (!form.name || !form.contact || !form.serviceName) {
      setMessage("Please fill name, contact and service name.");
      return;
    }

    const payload = {
      ...form,
      charges: form.charges ? Number(form.charges) : undefined
    };

    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/api/workers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) {
        setMessage(data.message || "Failed to register worker");
      } else {
        setMessage("Worker registered successfully!");
        setForm({ name: "", contact: "", timing: "", serviceName: "", charges: "", address: "" });
      }
    } catch (err) {
      console.error(err);
      setMessage("Network error. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: "2rem 0" }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }} className="card">
        <h2>Worker Registration</h2>
        <p style={{ color: "#b6dffd", marginBottom: 12 }}>Fill your details to register as a service worker.</p>

        <form onSubmit={handleSubmit}>
          <label className="form-field">
            <div>Name *</div>
            <input name="name" value={form.name} onChange={handleChange} />
          </label>

          <label className="form-field">
            <div>Contact *</div>
            <input name="contact" value={form.contact} onChange={handleChange} placeholder="phone or contact" />
          </label>

          <label className="form-field">
            <div>Service *</div>
            <select name="serviceName" value={form.serviceName} onChange={handleChange}>
              <option value="">Select service</option>
              <option>Painter</option>
              <option>Carpenter</option>
              <option>Electrician</option>
              <option>Plumber</option>
              <option>Cleaner</option>
              <option>Tutor</option>
            </select>
          </label>

          <label className="form-field">
            <div>Timing</div>
            <input name="timing" value={form.timing} onChange={handleChange} placeholder="e.g. 9am - 6pm" />
          </label>

          <label className="form-field">
            <div>Charges (₹)</div>
            <input name="charges" value={form.charges} onChange={handleChange} placeholder="per hour / per job" />
          </label>

          <label className="form-field">
            <div>Address</div>
            <textarea name="address" value={form.address} onChange={handleChange} rows={3} />
          </label>

          <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
            <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? "Saving..." : "Register Worker"}</button>
          </div>

          {message && <p style={{ marginTop: 12 }}>{message}</p>}
        </form>
      </div>
    </div>
  );
}
