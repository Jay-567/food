// src/pages/About.js
import React from "react";
import "../styles/About.css";
import foodImage from "../assets/pani-puri-1-wm.webp";

const About = () => {
  return (
    <div className="about-wrapper">
      {/* Top Section: Image + Main Content */}
      <div className="about-page">
        {/* Left: Image */}
        <div className="about-image">
          <img src={foodImage} alt="Eat World" />
        </div>

        {/* Right: Main Intro */}
        <div className="about-content">
          <h1>About Us</h1>
          <p>
            Welcome to Eat World, where we bring you the best of Indian street food with a twist!
            Founded by Virtue Corporate, we are proud to be India’s first snack franchise that is
            affordable, delicious, and trusted by thousands.
          </p>
          <p>
            Our journey began with a simple mission: to serve mouth-watering snacks that everyone
            can enjoy. From our signature Chicken Thattu Vadai to the ever-popular ₹10 Tea, we are
            committed to delivering flavor-packed moments every day.
          </p>
          {/* <p>
            Whether you’re looking for a quick bite or planning to start your own business with our
            franchise models, Eat World is here to make your experience delightful and rewarding.
          </p> */}
        </div>
      </div>

      {/* Bottom Section: Values + Join Us */}
      <div className="about-extra">
        <div className="about-values">
          <h2>Our Values</h2>
          <ul>
            <li>Quality Ingredients</li>
            <li>Affordable Pricing</li>
            <li>Customer Satisfaction</li>
            <li>Community Engagement</li>
          </ul>
        </div>

        <div className="about-join">
          <h2>Join Us</h2>
          <p>
            If you’re passionate about food and want to be part of our growing family, explore our
            franchise opportunities today!
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;