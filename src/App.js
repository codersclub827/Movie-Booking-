import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Contact from "./components/Contact";
import MovieList from "./components/MovieList";
import MovieDetails from "./components/MovieDetails";
import BookingForm from "./components/BookingForm";
import BookingSuccess from "./components/BookingSuccess";

function App() {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [bookingData, setBookingData] = useState(null);

  return (
    <Router>
      <Navbar />

      <Routes>
        {/* MAIN PAGES */}
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<MovieList setSelectedMovie={setSelectedMovie} />} />
        <Route path="/contact" element={<Contact />} />

        {/* BOOKING FLOW */}
        <Route path="/details" element={<MovieDetails selectedMovie={selectedMovie} />} />
        <Route
          path="/book"
          element={<BookingForm selectedMovie={selectedMovie} setBookingData={setBookingData} />}
        />
        <Route path="/success" element={<BookingSuccess bookingData={bookingData} />} />
      </Routes>
    </Router>
  );
}

export default App;
