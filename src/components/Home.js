// frontend/src/components/Home.js
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getToken } from "../utils/auth";

export default function Home() {
  const navigate = useNavigate();

  const services = [
    { id: 1, name: "Painter", img: "/images/painter.jpg", desc: "Professional wall and home painting." },
    { id: 2, name: "Carpenter", img: "/images/carpenter.jpg", desc: "Woodwork and furniture services." },
    { id: 3, name: "Electrician", img: "/images/electrician.jpg", desc: "Electrical repairs and installations." },
    { id: 4, name: "Tutor", img: "/images/tutor.jpg", desc: "Home and online tuition services." },
    { id: 5, name: "Plumber", img: "/images/plumber.jpg", desc: "Leak fixes and plumbing services." },
    { id: 6, name: "Cleaner", img: "/images/cleaning.jpg", desc: "Professional house cleaning." },
  ];

  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState(services);

  const handleSearch = () => {
    const q = query.trim().toLowerCase();
    if (!q) { setFiltered(services); return; }
    setFiltered(services.filter(s => s.name.toLowerCase().includes(q) || (s.desc || "").toLowerCase().includes(q)));
  };

  // Click handler for service image / card
  const handleServiceClick = (serviceName) => {
    const token = getToken();
    const targetPath = `/services/${encodeURIComponent(serviceName)}`;
    if (token) {
      // logged in -> go directly
      navigate(targetPath);
    } else {
      // not logged in -> redirect to login and remember target
      navigate("/login", { state: { redirect: targetPath } });
    }
  };

  return (
    <div>
      <header style={{ padding: "3rem 0", textAlign: "center" }}>
        <h1 style={{ fontSize: 36, color: "#8ec5ff" }}>Find local, trusted services</h1>
        <p style={{ color: "#b6dffd", marginTop: 8 }}>Connect with verified workers near you.</p>

        <div style={{ marginTop: 20, display: "flex", justifyContent: "center", gap: 8 }}>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search services or location..." style={{ padding: "0.6rem 0.8rem", width: 360, borderRadius: 6 }} />
          <button onClick={handleSearch} className="btn btn-primary">Search</button>
        </div>

        <div style={{ marginTop: 12 }}>
          <Link to="/worker/register" className="btn btn-outline" style={{ marginTop: 10 }}>I am a Worker - Register</Link>
        </div>
      </header>

      <section className="container" style={{ padding: "2rem 0" }}>
        <h2 style={{ marginBottom: 12 }}>Popular services</h2>
        <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))" }}>
          {filtered.map(s => (
            <div
              key={s.id}
              className="card"
              style={{ cursor: "pointer", userSelect: "none" }}
              onClick={() => handleServiceClick(s.name)}
              role="button"
              aria-label={`Open ${s.name} service`}
            >
              <img src={s.img} alt={s.name} style={{ width: "100%", height: 140, objectFit: "cover", borderRadius: 6 }} />
              <h3 style={{ marginTop: 10 }}>{s.name}</h3>
              <p style={{ fontSize: 14, color: "#cfeffd" }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
