import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, NavLink, useLocation, useNavigate, Navigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Home from "./Home";
import Screening from "./Screening";
import About from "./About";
import DRClasses from "./DRClasses";
import Appreciation from "./Appreciation";
import SplashScreen from "./SplashScreen";
import "./App.css";

function NavBar() {
  const navigate = useNavigate();
  return (
    <nav className="navbar">
      <div className="logo" onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
        AI Diabetic Retinopathy Screening
      </div>
      <div className="nav-buttons">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/screening">AI Screening</NavLink>
        <NavLink to="/dr-classes">DR Stages</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/appreciation">Appreciation</NavLink>
      </div>
    </nav>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        className="page-container"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/screening" element={<Screening />} />
          <Route path="/about" element={<About />} />
          <Route path="/dr-classes" element={<DRClasses />} />
          <Route path="/appreciation" element={<Appreciation />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  const [showSplash, setShowSplash] = useState(true);

  // Push "/" into history before the Router mounts so any refresh URL is overridden
  useEffect(() => {
    window.history.replaceState(null, "", "/");
  }, []);

  return (
    <>
      {showSplash && <SplashScreen onDone={() => setShowSplash(false)} />}
      {!showSplash && (
        <Router>
          <div className="app">
            <NavBar />
            <AnimatedRoutes />
          </div>
        </Router>
      )}
    </>
  );
}

export default App;