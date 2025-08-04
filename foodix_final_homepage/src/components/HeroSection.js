// src/components/HeroSection.js
import React, { useEffect } from "react";
import "../styles/HeroSection.css";

// Assets
import panipuri from "../assets/hero-beef1.png";
import bgImg from "../assets/hero-beef-bg.png";


import el5 from "../assets/el-5.png";
import el6 from "../assets/el-6.png";

// Optional Libraries
import WOW from "wowjs";
import Parallax from "parallax-js";

const HeroSection = () => {
  useEffect(() => {
    new WOW.WOW().init();

    const scenes = document.querySelectorAll(".scene");
    scenes.forEach((scene) => {
      new Parallax(scene);
    });
  }, []);

  return (
    <section className="hero-section">
      {/* Background Banner */}
      <div className="hero-bg-img text-center">
        <img src={bgImg} alt="Food Background" />
        <div className="hero-content text-center">
          <h1 className="hero-title wow fadeInDown">
            Feel the Taste by Heart <span>Endrum Anbudan ❤️</span>
          </h1>
        
        
        </div>
      </div>

      {/* Floating Elements */}
    
        <div className="scene element el-five" data-depth="0.25">
          <img src={el5} alt="Decor Element 5" />
        </div>
        <div className="scene element el-six" data-depth="0.35">
          <img src={el6} alt="Decor Element 6" />
        </div>
   
     

      {/* Main Hero Image (Panipuri) */}
      <div className="hero-image text-center wow fadeInUp" data-wow-delay=".6s">
        <img src={panipuri} alt="Panipuri" className="panipuri" />
        {/* Optional floating overlay */}
        {/*
   
        */}
      </div>
    </section>
  );
};

export default HeroSection;