// src/pages/Contact.js
import React, { useState } from "react";
import "../styles/Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message submitted:\n" + JSON.stringify(formData, null, 2));
    setFormData({ name: "", mobile: "", message: "" });
  };

  return (
    <div className="contact-container">
      <header className="contact-header">
        <h1>We’d love to hear from you!</h1>
        <p>Interested in our snacks? Want to open your own outlet? Let’s connect.</p>
      </header>

      <section className="contact-content">
        <div className="contact-info">
          <h2>📍 Get in Touch</h2>
          <ul>
            <li><strong>Address:</strong> Virtue Corporate, Coimbatore</li>
            <li><strong>Phone:</strong> <a href="tel:+917708388967">+91 77083 88967</a></li>
            <li><strong>Email:</strong> <a href="mailto:virtueeatworld@gmail.com">virtueeatworld@gmail.com</a></li>
            <li><strong>Instagram:</strong> <a href="https://instagram.com/eatworldofficial" target="_blank" rel="noopener noreferrer">@eatworldofficial</a></li>
            <li><strong>Website:</strong> <a href="https://yourdomain.com" target="_blank" rel="noopener noreferrer">yourdomain.com</a></li>
          </ul>
        </div>

        <div className="contact-form">
          <h2>📬 Quick Contact Form</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="mobile"
              placeholder="Your Mobile"
              value={formData.mobile}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />
            <button type="submit">Send Message</button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;