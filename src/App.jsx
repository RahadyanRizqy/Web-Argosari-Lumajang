import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import ProfilDesa from "./pages/ProfilDesa";
import Infografis from "./pages/Infografis";
import Wisata from "./pages/Wisata";
import Galeri from "./pages/Galeri";

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen w-full overflow-x-clip bg-[#F6F5F0] text-[#152219] font-sans selection:bg-[#5A8F56] selection:text-white">
        <Navbar />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profil" element={<ProfilDesa />} />
            <Route path="/infografis" element={<Infografis />} />
            <Route path="/wisata" element={<Wisata />} />
            <Route path="/galeri" element={<Galeri />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}
