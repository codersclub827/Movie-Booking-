import React from "react";

function BookingSuccess({ bookingData }) {
  if (!bookingData) {
    return <p>No booking data found.</p>;
  }

  return (
    <div className="p-4 text-center">
      <h1 className="text-2xl font-bold mb-4">Booking Confirmed!</h1>
      <img src={bookingData.movie.image} alt={bookingData.movie.title} className="mx-auto w-1/3 rounded mb-4" />
      <p><strong>Movie:</strong> {bookingData.movie.title}</p>
      <p><strong>Name:</strong> {bookingData.name}</p>
      <p><strong>Email:</strong> {bookingData.email}</p>
      <p><strong>Mobile:</strong> {bookingData.mobile}</p>
      <p><strong>Booking ID:</strong> {bookingData.bookingId}</p>
    </div>
  );
}

export default BookingSuccess;
