// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutUs from "./pages/AboutUs";
import Menu from "./pages/Menu";
import Contact from "./pages/Contact";
import MenuItemDetail from "./pages/MenuItemDetail";


const Home = () => (
  <>
    <HeroSection />
    {/* Add more home sections here if needed */}
    {/* <Navbar/> */}
  </>
);

const App = () => {
  return (
    <Router>
        {/* <HeroSection /> */}
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/contact" element={<Contact />} />
        {/* <Route path="/" element={<Menu />} /> */}
        <Route path="/menu/:slug" element={<MenuItemDetail />} />
      </Routes>
    </Router>
  );
};

export default App;



// src/App.js
// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import Navbar from "./components/Navbar";
// // import other pages like About, Menu, Contact as needed

// function App() {
//   return (
//     <Router>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         {/* Add other routes here */}
//         <Route path="/about" element={<About />} />
//         <Route path="/menu" element={<Menu />} />
//         <Route path="/contact" element={<Contact />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;
