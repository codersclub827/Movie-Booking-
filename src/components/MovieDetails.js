import React from "react";
import { useNavigate } from "react-router-dom";

function MovieDetails({ selectedMovie }) {
  const navigate = useNavigate();

  if (!selectedMovie) {
    return <p>No movie selected.</p>;
  }

  return (
    <div className="p-4 text-center">
      <h1 className="text-2xl font-bold">{selectedMovie.title}</h1>
      <img src={selectedMovie.image} alt={selectedMovie.title} className="mx-auto my-4 w-1/3 rounded" />
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
        onClick={() => navigate("/book")}
      >
        Book Seat
      </button>
    </div>
  );
}

export default MovieDetails;


