// src/pages/Menu.js
import React from "react";
import "../styles/Menu.css";

// ✅ Import images (renamed to remove spaces in filenames)
import imgChicken from "../assets/chicken-thattu-vadai.avif";
import imgNorukals from "../assets/special norukals.jpg";
import imgChocolate from "../assets/chocolate puri.jpg";
import imgBubbleTea from "../assets/BubbleTea.jpg";
import imgTea from "../assets/tea.jpg";
import imgMuttaMittai from "../assets/muttamittai.jpg";

const menuItems = [
  {
    name: "Chicken-Thattu-Vadai",
    emoji: "🍔",
    price: "₹40",
    image: imgChicken,
  },
  {
    name: "Special Norukals",
    emoji: "🫓",
    price: "₹25",
    image: imgNorukals,
  },
  {
    name: "Chocolate Puri",
    emoji: "🧁",
    price: "₹30",
    image: imgChocolate,
  },
  {
    name: "Bubble Tea",
    emoji: "🧋",
    price: "₹50",
    image: imgBubbleTea,
  },
  {
    name: "Mutta Mittai",
    emoji: "🍳",
    price: "₹20",
    image: imgMuttaMittai,
  },
  {
    name: "Tea",
    emoji: "🍵",
    price: "₹10",
    image: imgTea,
  },
];

const specialties = [
  "✨ Tea at ₹10",
  "✨ Mutta Mittai",
  "✨ Bubble Tea",
  "✨ Always Fresh & Fast",
];

const Menu = () => {
  return (
    <div className="menu-page">
      <h1>Our Menu Highlights</h1>

      {/* Specialties Strip */}
      <div className="specialties-strip">
        <div className="scrolling-text">
          {specialties.map((item, index) => (
            <span key={index} className="specialty-item">{item}</span>
          ))}
        </div>
      </div>

      {/* Menu Grid */}
      <div className="menu-grid">
        {menuItems.map((item, index) => (
          <div key={index} className="menu-card">
            <img
              src={item.image}
              alt={item.name}
              className="menu-image"
              onError={(e) => {
                e.target.src = "https://via.placeholder.com/300x200?text=Image+Not+Found";
              }}
            />
            <div className="menu-info">
              <h3>{item.emoji} {item.name}</h3>
              <p className="price">{item.price}</p>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Button */}
      <div className="cta-button">
        <a href="/full-menu">See Full Menu</a>
      </div>
    </div>
  );
};

export default Menu;
