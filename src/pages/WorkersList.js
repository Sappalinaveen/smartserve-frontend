import React, { useEffect, useState } from "react";
const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000";

export default function WorkersList() {
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE}/api/workers`);
        const data = await res.json();
        setWorkers(data.workers || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="container" style={{ padding: "2rem 0" }}>
      <h2>Registered Workers</h2>
      {loading ? <p>Loading...</p> : (
        <div style={{ display:"grid", gap:8 }}>
          {workers.map(w => (
            <div key={w._id} className="card">
              <strong>{w.name}</strong> — {w.serviceName} • {w.contact}
              <div style={{ fontSize:13, color:"#b6dffd" }}>{w.address}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
