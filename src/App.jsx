import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Stadistics from "./components/Stadistics";
import Favorites from "./components/Favorites";
import Footer from "./components/Footer";
import Sold from "./components/Sold";
import Login from "./components/Login";
import { AuthProvider } from "./context/AuthContext";

export default function App() {
  const [blackTheme, setBlackTheme] = useState(() => {
    const saved = localStorage.getItem("blackTheme");
    return saved === "true";
  });

  useEffect(() => {
    localStorage.setItem("blackTheme", blackTheme);
  }, [blackTheme]);

  return (
    <AuthProvider>
      <Router>
        <div className={blackTheme ? "dark bg-gray-900 text-white min-h-screen" : "bg-white text-black min-h-screen"}>
          <Header activo={blackTheme} setActivo={setBlackTheme} />
          <Routes>
            <Route path="/home" element={<Home />} />
            <Route path="/estadisticas" element={<Stadistics />} />
            <Route path="/favoritos" element={<Favorites />} />
            <Route path="/vendidos" element={<Sold />} />
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<Home />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}
