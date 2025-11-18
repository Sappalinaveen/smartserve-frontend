import React from "react";
import { Link } from "react-router-dom";

export default function Services() {
  const services = [
    "Painter", "Carpenter", "Electrician", "Plumber", "Cleaner", "Tutor"
  ];

  return (
    <div className="container" style={{ padding: "2rem 0" }}>
      <h1>Services</h1>
      <ul style={{ marginTop: 12 }}>
        {services.map(s => (
          <li key={s} className="card" style={{ marginBottom: 8 }}>
  <Link to={`/services/${encodeURIComponent(s)}`} style={{ color: "#8ec5ff", textDecoration: "none" }}>
    {s}
  </Link>
</li>
        ))}
      </ul>
    </div>
  );
}
