import React from "react";

function Contact() {
  return (
    <div style={contactStyle}>
      <h1>Contact Us</h1>
      <p>Email: dishajoshi@moviebooking.com</p>
      <p>Mobile: 8876567890</p>
      <p>Address: pune, India</p>
    </div>
  );
}

const contactStyle = {
  padding: "60px",
  textAlign: "center",
};

export default Contact;
