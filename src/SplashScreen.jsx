import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function SplashScreen({ onDone }) {
  const [phase, setPhase] = useState("in"); // "in" → "hold" → "out"

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("hold"), 800);
    const t2 = setTimeout(() => setPhase("out"), 2800);
    const t3 = setTimeout(() => onDone(), 3400);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onDone]);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          style={{
            position: "fixed", inset: 0, zIndex: 9999,
            background: "#0f2540",
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            gap: "0",
          }}
        >
          {/* Eye icon */}
          <motion.div
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
            style={{
              width: 80, height: 80,
              background: "linear-gradient(135deg, #0891b2, #06b6d4)",
              borderRadius: "22px",
              display: "flex", alignItems: "center", justifyContent: "center",
              marginBottom: "28px",
              boxShadow: "0 8px 32px rgba(8,145,178,0.45)",
            }}
          >
            <svg width="40" height="40" viewBox="0 0 24 24" fill="white">
              <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
            </svg>
          </motion.div>

          {/* Project name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.55 }}
            style={{
              fontFamily: "'Inter', 'Segoe UI', sans-serif",
              fontSize: "clamp(22px, 4vw, 36px)",
              fontWeight: 700,
              color: "#ffffff",
              letterSpacing: "-0.3px",
              marginBottom: "12px",
              textAlign: "center",
            }}
          >
            AI Diabetic Retinopathy
            <span style={{ color: "#0891b2", display: "block" }}>Screening System</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            style={{
              fontFamily: "'Inter', 'Segoe UI', sans-serif",
              fontSize: "15px",
              color: "rgba(255,255,255,0.5)",
              letterSpacing: "0.3px",
              textAlign: "center",
              maxWidth: "340px",
              lineHeight: 1.6,
              marginBottom: "48px",
            }}
          >
            Early detection. Better outcomes. Powered by deep learning.
          </motion.p>

          {/* Loading bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            style={{ width: "180px", height: "3px", background: "rgba(255,255,255,0.1)", borderRadius: "2px", overflow: "hidden" }}
          >
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ delay: 0.75, duration: 1.8, ease: "easeInOut" }}
              style={{ height: "100%", background: "linear-gradient(90deg, #0891b2, #06b6d4)", borderRadius: "2px" }}
            />
          </motion.div>

          {/* Institute / footer text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            style={{
              position: "absolute", bottom: "32px",
              fontFamily: "'Inter', sans-serif",
              fontSize: "11.5px",
              color: "rgba(255,255,255,0.2)",
              letterSpacing: "1.5px",
              textTransform: "uppercase",
            }}
          >
            Deep Learning · Computer Vision · Healthcare AI
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default SplashScreen;
