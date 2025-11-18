// frontend/src/components/Navbar.js
import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { getUser, clearAuth } from "../utils/auth";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(getUser());

  useEffect(() => {
    const onStorage = () => setUser(getUser());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleLogout = () => {
    clearAuth();
    setUser(null);
    if (location.pathname !== "/") navigate("/");
  };

  const navLinkStyle = {
    color: "#cfeffd",
    textDecoration: "none",
    fontWeight: 500,
  };

  const activeStyle = {
    color: "#7dd3fc",
    fontWeight: 600,
  };

  return (
    <nav
      style={{
        padding: "1rem",
        borderBottom: "1px solid rgba(255,255,255,0.04)",
        background: "linear-gradient(90deg,#071029,#000)",
      }}
    >
      <div
        className="container"
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}
      >
        {/* Left: Logo and brand */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <img
            src="/images/logo.jpg"
            alt="SmartServe"
            style={{ width: 44, height: 44, borderRadius: 6, objectFit: "cover" }}
          />
          <Link to="/" style={{ fontSize: 20, fontWeight: 700, color: "#7dd3fc" }}>
            SmartServe
          </Link>
        </div>

        {/* Center: Nav links */}
        <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
          <Link
            to="/"
            style={location.pathname === "/" ? activeStyle : navLinkStyle}
          >
            Home
          </Link>
          <Link
            to="/services"
            style={location.pathname.startsWith("/services") ? activeStyle : navLinkStyle}
          >
            Services
          </Link>
          <Link
            to="/contact"
            style={location.pathname === "/contact" ? activeStyle : navLinkStyle}
          >
            Contact
          </Link>
          <Link
            to="/feedback"
            style={location.pathname === "/feedback" ? activeStyle : navLinkStyle}
          >
            Feedback
          </Link>
        </div>

        {/* Right: Auth controls */}
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {!user ? (
            <>
              <Link to="/login" style={navLinkStyle}>
                Login
              </Link>
              <Link to="/signup" className="btn btn-outline">
                Sign Up
              </Link>
            </>
          ) : (
            <>
              <span style={{ color: "#cfeffd" }}>Hi, {user.name}</span>
              <button onClick={handleLogout} className="btn btn-outline">
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
