import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Stadistics from "./components/Stadistics";
import Favorites from "./components/Favorites";
import Footer from "./components/Footer";
import Sold from "./components/Sold";

export default function App() {
  const [blackTheme, setBlackTheme] = useState(() => {
    const saved = localStorage.getItem("blackTheme");
    return saved === "true";
  });

  useEffect(() => {
    localStorage.setItem("blackTheme", blackTheme);
  }, [blackTheme]);

  return (
    <Router>
      <div className={blackTheme ? "dark bg-gray-900 text-white min-h-screen" : "bg-white text-black min-h-screen"}>
        <Header activo={blackTheme} setActivo={setBlackTheme} />
        {/* 
        <header className="bg-blue-700 dark:bg-blue-900 text-white shadow">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold tracking-wide">🚗 Mi Garage Hot Wheels</h1>
            <DarkModeToggle activo={modoOscuro} setActivo={setModoOscuro} />
          </div>
        </header> 
        */}
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/estadisticas" element={<Stadistics />} />
          <Route path="/favoritos" element={<Favorites />} />
          <Route path="/vendidos" element={<Sold />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}