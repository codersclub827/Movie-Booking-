import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div style={containerStyle}>
      <div style={overlayStyle}>
        <h1 style={titleStyle}>🎬 Movie Booking App</h1>
        <p style={textStyle}>Book your favourite movies easily</p>

        <button style={buttonStyle} onClick={() => navigate("/movies")}>
          Explore Movies
        </button>
      </div>
    </div>
  );
}

/* MAIN BACKGROUND */
const containerStyle = {
  minHeight: "100vh",
  backgroundImage: "url('/images/home-bg.jpg')", // ✅ BACKGROUND IMAGE
  backgroundSize: "cover",          // image full screen
  backgroundPosition: "center",     // image center
  backgroundRepeat: "no-repeat",    // no repeat
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

/* DARK OVERLAY */
const overlayStyle = {
  backgroundColor: "rgba(0,0,0,0.6)", // dark transparent layer
  padding: "50px",
  borderRadius: "15px",
  textAlign: "center",
  color: "#fff",
};

/* TEXT STYLES */
const titleStyle = {
  fontSize: "40px",
  marginBottom: "10px",
};

const textStyle = {
  fontSize: "18px",
};

/* BUTTON */
const buttonStyle = {
  marginTop: "20px",
  padding: "12px 30px",
  fontSize: "16px",
  cursor: "pointer",
  border: "none",
  borderRadius: "6px",
};

export default Home;
