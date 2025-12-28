import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 40px",
        backgroundColor: "#111",
      }}
    >
      <h2 style={{ color: "#fff", margin: 0 }}>🎬 MovieBooking</h2>

      <div style={{ display: "flex", gap: "25px" }}>
        <Link style={linkStyle} to="/">Home</Link>
        <Link style={linkStyle} to="/movies">Movies</Link>
        <Link style={linkStyle} to="/contact">Contact</Link>
      </div>
    </nav>
  );
}

const linkStyle = {
  color: "#fff",
  textDecoration: "none",
  fontSize: "18px",
};

export default Navbar;
