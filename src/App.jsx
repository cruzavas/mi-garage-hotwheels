import React, { useState, useEffect, lazy, Suspense } from "react";
import Header from "./components/Header";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./components/Home";
import Favorites from "./components/Favorites";
import Footer from "./components/Footer";
import Sold from "./components/Sold";
import Login from "./components/Login";
import { AuthProvider } from "./context/AuthContext";

// recharts es la dependencia más pesada: solo se descarga al abrir Estadísticas.
const Statistics = lazy(() => import("./components/Statistics"));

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
          <Suspense fallback={<p className="container mx-auto p-4 text-gray-500 dark:text-gray-400">Cargando...</p>}>
          <Routes>
            <Route path="/home" element={<Home />} />
            <Route path="/estadisticas" element={<Statistics />} />
            <Route path="/favoritos" element={<Favorites />} />
            <Route path="/vendidos" element={<Sold />} />
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
          </Suspense>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}
