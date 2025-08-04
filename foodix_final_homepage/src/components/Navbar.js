// src/components/Navbar.js
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";
import Eat_World_New from "../assets/Eat World New .png";

const Navbar = () => {
  const [homeDropdownOpen, setHomeDropdownOpen] = useState(false);
  const [menuDropdownOpen, setMenuDropdownOpen] = useState(false);
  const [norukalsDropdownOpen, setNorukalsDropdownOpen] = useState(false);
  const [paniPuriDropdownOpen, setPaniPuriDropdownOpen] = useState(false);
  const [thattuVadaiDropdownOpen, setThattuVadaiDropdownOpen] = useState(false);
  const [dessertsDropdownOpen, setDessertsDropdownOpen] = useState(false);

  const closeAllDropdowns = () => {
    setHomeDropdownOpen(false);
    setMenuDropdownOpen(false);
    setNorukalsDropdownOpen(false);
    setPaniPuriDropdownOpen(false);
    setThattuVadaiDropdownOpen(false);
    setDessertsDropdownOpen(false);
  };

  const toggle = (setter) => setter((prev) => !prev);

  return (
    <nav className="navbar">
      <Link to="/">
        <img src={Eat_World_New} alt="Delicious Eat_World_New " className="Eat_World_New" />
      </Link>

      <ul className="nav-links">
        {/* Home dropdown */}
        <li className="dropdown">
          <span onClick={() => toggle(setHomeDropdownOpen)}>Home ▾</span>
          {homeDropdownOpen && (
            <ul className="dropdown-menu">
              <li><Link to="/special-norukals" onClick={closeAllDropdowns}>Special Norukals</Link></li>
              <li><Link to="/special-pani-puri" onClick={closeAllDropdowns}>Special Pani Puri</Link></li>
              <li><Link to="/special-thattu-vadai" onClick={closeAllDropdowns}>Special Thattu Vadai</Link></li>
              <li><Link to="/desserts" onClick={closeAllDropdowns}>Desserts</Link></li>
            </ul>
          )}
        </li>

        {/* Menu dropdown with sub-dropdowns */}
        <li className="dropdown">
          <span onClick={() => toggle(setMenuDropdownOpen)}>Menu ▾</span>
          {menuDropdownOpen && (
            <ul className="dropdown-menu">
              {/* Norukals */}
              <li className="sub-dropdown">
                <span onClick={() => toggle(setNorukalsDropdownOpen)}>Norukals ▸</span>
                {norukalsDropdownOpen && (
                  <ul className="sub-dropdown-menu">
                    <li><Link to="/norukals/special" onClick={closeAllDropdowns}>Special Norukals – ₹40</Link></li>
                    <li><Link to="/norukals/egg" onClick={closeAllDropdowns}>Egg Norukals – ₹50</Link></li>
                    <li><Link to="/norukals/chicken" onClick={closeAllDropdowns}>Chicken Norukals – ₹60</Link></li>
                  </ul>
                )}
              </li>

              {/* Pani Puri */}
              <li className="sub-dropdown">
                <span onClick={() => toggle(setPaniPuriDropdownOpen)}>Pani Puri ▸</span>
                {paniPuriDropdownOpen && (
                  <ul className="sub-dropdown-menu">
                    <li><Link to="/pani-puri/special" onClick={closeAllDropdowns}>Special Pani Puri – ₹40</Link></li>
                    <li><Link to="/pani-puri/mayo" onClick={closeAllDropdowns}>Mayonnaise Puri – ₹40</Link></li>
                    <li><Link to="/pani-puri/dahi" onClick={closeAllDropdowns}>Dahi Puri – ₹50</Link></li>
                    <li><Link to="/pani-puri/chicken" onClick={closeAllDropdowns}>Chicken Puri – ₹50</Link></li>
                    <li><Link to="/pani-puri/mutta-mittai" onClick={closeAllDropdowns}>Mutta Mittai – ₹40</Link></li>
                  </ul>
                )}
              </li>

              {/* Thattu Vadai */}
              <li className="sub-dropdown">
                <span onClick={() => toggle(setThattuVadaiDropdownOpen)}>Thattu Vadai ▸</span>
                {thattuVadaiDropdownOpen && (
                  <ul className="sub-dropdown-menu">
                    <li><Link to="/thattu-vadai/special" onClick={closeAllDropdowns}>Classic Thattu Vadai – ₹30</Link></li>
                    <li><Link to="/thattu-vadai/egg" onClick={closeAllDropdowns}>Egg Thattu Vadai – ₹45</Link></li>
                    <li><Link to="/thattu-vadai/chicken" onClick={closeAllDropdowns}>Chicken Thattu Vadai – ₹55</Link></li>
                  </ul>
                )}
              </li>

              {/* Desserts */}
              <li className="sub-dropdown">
                <span onClick={() => toggle(setDessertsDropdownOpen)}>Desserts ▸</span>
                {dessertsDropdownOpen && (
                  <ul className="sub-dropdown-menu">
                    <li><Link to="/desserts/jalebi" onClick={closeAllDropdowns}>Jalebi – ₹30</Link></li>
                    <li><Link to="/desserts/rasgulla" onClick={closeAllDropdowns}>Rasgulla – ₹40</Link></li>
                    <li><Link to="/desserts/gulab-jamun" onClick={closeAllDropdowns}>Gulab Jamun – ₹35</Link></li>
                  </ul>
                )}
              </li>
            </ul>
          )}
        </li>

        <li><Link to="/contact" onClick={closeAllDropdowns}>Contact</Link></li>
        <li><Link to="/about" onClick={closeAllDropdowns}>About Us</Link></li>
      </ul>

      <div className="nav-buttons">
        <button className="book-btn">Sign In</button>
      </div>
    </nav>
  );
};

export default Navbar;
