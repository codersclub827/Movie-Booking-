import React from "react";
import { useNavigate } from "react-router-dom";

const movies = [
  { id: 1, title: "3 idiots", image: "images/3 idiots.jpg" },
  { id: 2, title: "anaconda", image: "/images/anaconda.jpg" },
  { id: 3, title: "dhurandhar", image: "images/dhurandhar.jpg" },
  { id: 4, title: "tu meri mai tera", image: "/images/tu meri main tera .jpg" },
  { id: 5, title: "judva2", image: "/images/judva 2.jpg" },
];

function MovieList({ setSelectedMovie }) {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: "url('/images/backgroundImage.jpg')", // ✅ BACKGROUND IMAGE
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        padding: "30px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px",
          color: "#fff",
          textShadow: "2px 2px 4px #000",
        }}
      >
        Movie List
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "30px",
        }}
      >
        {movies.map((movie) => (
          <div
            key={movie.id}
            onClick={() => {
              setSelectedMovie(movie);
              navigate("/details");
            }}
            style={{
              cursor: "pointer",
              borderRadius: "12px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.4)",
              backgroundColor: "#fff",
              overflow: "hidden",
            }}
          >
            <img
              src={movie.image}
              alt={movie.title}
              style={{
                width: "100%",
                height: "320px",
                objectFit: "contain",
                backgroundColor: "#000",
              }}
            />

            <h3
              style={{
                textAlign: "center",
                padding: "12px",
                margin: 0,
                fontSize: "18px",
                textTransform: "capitalize",
              }}
            >
              {movie.title}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieList;