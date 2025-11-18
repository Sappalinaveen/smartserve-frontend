import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000";

export default function ServiceWorkers() {
  const { serviceName } = useParams();
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchWorkers() {
      try {
        const res = await fetch(`${API_BASE}/api/workers?serviceName=${encodeURIComponent(serviceName)}`);
        const data = await res.json();
        setWorkers(data.workers || []);
      } catch (err) {
        console.error("Error loading workers:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchWorkers();
  }, [serviceName]);

  return (
    <div className="container" style={{ padding: "2rem 0" }}>
      <h1 style={{ marginBottom: "1rem", color: "#8ec5ff" }}>{serviceName} Services</h1>
      {loading ? (
        <p>Loading workers...</p>
      ) : workers.length === 0 ? (
        <p>No workers found for this service.</p>
      ) : (
        <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))" }}>
          {workers.map((w) => (
            <div key={w._id} className="card">
              <h3>{w.name}</h3>
              <p><strong>Contact:</strong> {w.contact}</p>
              {w.timing && <p><strong>Timing:</strong> {w.timing}</p>}
              {w.charges && <p><strong>Charges:</strong> ₹{w.charges}</p>}
              {w.address && <p><strong>Address:</strong> {w.address}</p>}
            </div>
          ))}
        </div>
      )}
      <div style={{ marginTop: 20 }}>
        <Link to="/" className="btn btn-outline">← Back to Home</Link>
      </div>
    </div>
  );
}
