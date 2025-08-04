// src/pages/Home.js
import React from "react";
import "../styles/Home.css";


const Home = () => {
  return (
    <div className="home-container">
      <section className="hero">
        <h1>Feel the Taste by Heart — Endrum Anbudan ❤️</h1>
        <h3>India’s 1st Snack Franchise – Affordable. Delicious. Trusted.</h3>
        <div className="cta-buttons">
          <button>📍 Find a Stall</button>
          <button>🚀 Start a Franchise</button>
        </div>
      </section>

      <section className="about-preview">
        <h2>About Eat World</h2>
        <p>
          Virtue’s Eat World is not just a snack corner — it’s a food revolution powered by Virtue Corporate.
          From crunchy Thattu Vadai to our famous Tea for just ₹10, we serve flavor-packed moments to thousands every day.
        </p>
        <p>
          Whether you're hungry or ready to start your business journey, we’ve got something sizzling for you.
        </p>
        <button>Know More → About Us</button>
      </section>

      <section className="menu-preview">
        <h2>Our Menu Highlights</h2>
        <ul>
          <li>🍔 Chicken Thattu Vadai</li>
          <li>🫓 Special Norukals</li>
          <li>🧁 Chocolate Puri</li>
          <li>🧋 Bubble Tea</li>
          <li>🍳 Mutta Mittai</li>
          <li>🍵 Tea (₹10 only!)</li>
        </ul>
        <button>See Full Menu</button>
      </section>

      <section className="specialties">
        <marquee>✨ Tea at ₹10  ✨ Mutta Mittai  ✨ Bubble Tea  ✨ Always Fresh & Fast</marquee>
      </section>

      <section className="franchise">
        <h2>Franchise Opportunity</h2>
        <p>Want to run your own snack stall or shop? Eat World offers 2 franchise models that are easy to set up, profitable, and fully supported by our team.</p>
        <button>Explore Franchise Models</button>
      </section>

      <section className="testimonials">
        <h2>Customer Love</h2>
        <p>💬 “Best tea in town!”</p>
        <p>💬 “Affordable & tasty – my go-to snack place!”</p>
      </section>

      <footer>
        <p>📍 Coimbatore  📞 +91 77083 88967  📧 virtueeatworld@gmail.com</p>
        <p>📸 Instagram: @eatworldofficial  🌐 www.yourdomain.com</p>
      </footer>
    </div>
  );
};

export default Home;
