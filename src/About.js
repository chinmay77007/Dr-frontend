import React from "react";
import { motion } from "framer-motion";
import "./App.css";

/* ── Update with your real details ── */
const TEAM = [
  {
    name: "Chinmay Kolambkar",
    role: "Project Lead & ML Engineer",
    image: null,
    linkedin: "https://linkedin.com",
    initials: "CK",
    color: "#1d6db5",
  },
  {
    name: "Kshiteej Rajure",
    role: "Deep Learning & Model Training",
    image: null,
    linkedin: "https://linkedin.com",
    initials: "KR",
    color: "#0891b2",
  },
  {
    name: "Pravin Badgujar",
    role: "Backend & API Integration",
    image: null,
    linkedin: "https://linkedin.com",
    initials: "PB",
    color: "#7c3aed",
  },
  {
    name: "Chetan Dhawade",
    role: "Frontend & UI/UX Design",
    image: null,
    linkedin: "https://linkedin.com",
    initials: "CD",
    color: "#0d9488",
  },
];

const TECH = [
  { icon: "⚛️", name: "React.js",              desc: "Frontend interface & routing" },
  { icon: "🐍", name: "Python (Flask/FastAPI)", desc: "Backend prediction API" },
  { icon: "🧠", name: "TensorFlow / Keras",     desc: "Deep learning framework" },
  { icon: "🔬", name: "CNN",                    desc: "Image classification model" },
  { icon: "🎯", name: "Grad-CAM++",             desc: "AI decision visualization" },
  { icon: "✨", name: "Framer Motion",          desc: "Page transition animations" },
];

function LiIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function TeamCard({ member, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.09, duration: 0.44 }}
      whileHover={{ y: -6, boxShadow: "0 16px 40px rgba(29,109,181,0.16)" }}
      style={{
        background: "#fff", border: "1px solid #e2e8f0",
        borderRadius: "16px", padding: "36px 24px 28px",
        textAlign: "center", position: "relative", overflow: "hidden",
        boxShadow: "0 3px 14px rgba(0,0,0,0.07)",
        display: "flex", flexDirection: "column", alignItems: "center",
        transition: "box-shadow 0.18s ease",
      }}
    >
      {/* Colour top bar */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 4,
        background: `linear-gradient(90deg, ${member.color}, #38bdf8)`,
      }} />
      {/* Corner glow */}
      <div style={{
        position: "absolute", top: -40, right: -40, width: 120, height: 120,
        background: `radial-gradient(circle, ${member.color}14 0%, transparent 70%)`,
        pointerEvents: "none",
      }} />

      {/* Avatar */}
      {member.image ? (
        <img src={member.image} alt={member.name} style={{
          width: 100, height: 100, borderRadius: "50%", objectFit: "cover",
          border: `3px solid ${member.color}33`, marginBottom: 18,
          boxShadow: `0 6px 20px ${member.color}30`,
        }} />
      ) : (
        <div style={{
          width: 100, height: 100, borderRadius: "50%",
          background: `linear-gradient(135deg, ${member.color}18, ${member.color}3a)`,
          border: `2px solid ${member.color}30`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "28px", fontWeight: 700, color: member.color,
          marginBottom: 18, letterSpacing: "-0.5px",
          boxShadow: `0 6px 20px ${member.color}20`,
        }}>{member.initials}</div>
      )}

      <div style={{ fontWeight: 700, fontSize: "16.5px", color: "#1e293b", marginBottom: 6 }}>
        {member.name}
      </div>
      <div style={{ fontSize: "13px", color: "#64748b", fontWeight: 500, lineHeight: 1.55, marginBottom: 22 }}>
        {member.role}
      </div>

      <a
        href={member.linkedin} target="_blank" rel="noopener noreferrer"
        style={{
          display: "inline-flex", alignItems: "center", gap: 7,
          fontSize: "13px", fontWeight: 600, color: "#0a66c2",
          background: "#eef6ff", border: "1px solid #bfdbfe",
          padding: "8px 18px", borderRadius: "20px", textDecoration: "none",
          transition: "all 0.15s ease", marginTop: "auto",
        }}
        onMouseEnter={e => { e.currentTarget.style.background = "#0a66c2"; e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = "#0a66c2"; }}
        onMouseLeave={e => { e.currentTarget.style.background = "#eef6ff"; e.currentTarget.style.color = "#0a66c2"; e.currentTarget.style.borderColor = "#bfdbfe"; }}
      >
        <LiIcon /> LinkedIn
      </a>
    </motion.div>
  );
}

function About() {
  return (
    <div style={{ maxWidth: "1060px", margin: "0 auto", padding: "44px 24px 72px", fontFamily: "'Inter','Segoe UI',sans-serif" }}>

      {/* ── Hero Header ─────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}
        style={{
          background: "linear-gradient(135deg, #0f2540 0%, #1a3a5c 55%, #1d6db5 100%)",
          borderRadius: "18px", padding: "50px 56px",
          marginBottom: "32px", textAlign: "center",
          boxShadow: "0 8px 32px rgba(15,37,64,0.28)",
          position: "relative", overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", top: -60, right: -60, width: 240, height: 240, background: "radial-gradient(circle, rgba(56,189,248,0.15) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -40, left: "12%", width: 180, height: 180, background: "radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          fontSize: "11px", fontWeight: 700, letterSpacing: "1px",
          textTransform: "uppercase", color: "#7dd3fc",
          background: "rgba(255,255,255,0.08)", border: "1px solid rgba(125,211,252,0.25)",
          padding: "5px 14px", borderRadius: "20px", marginBottom: 18,
          position: "relative", zIndex: 1,
        }}>About the Project</div>

        <h1 style={{
          fontSize: "clamp(24px, 3vw, 34px)", fontWeight: 700,
          color: "#fff", letterSpacing: "-0.4px", marginBottom: 14,
          position: "relative", zIndex: 1,
        }}>
          AI Diabetic Retinopathy<br />
          <span style={{ color: "#7dd3fc" }}>Screening System</span>
        </h1>
        <p style={{
          fontSize: "15px", color: "rgba(255,255,255,0.62)",
          maxWidth: "540px", margin: "0 auto", lineHeight: 1.8,
          position: "relative", zIndex: 1,
        }}>
          Built by a dedicated team of engineers and researchers to enable early,
          AI-powered detection of diabetic retinopathy — making quality eye care accessible to all.
        </p>
      </motion.div>

      {/* ── Core Team ───────────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.4 }}
        style={{ marginBottom: "32px" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
          <div style={{ width: 3, height: 24, background: "linear-gradient(180deg, #1d6db5, #38bdf8)", borderRadius: 2, flexShrink: 0 }} />
          <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#1e293b", margin: 0 }}>Core Team</h2>
          <div style={{ flex: 1, height: 1, background: "linear-gradient(90deg, #e2e8f0, transparent)" }} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "18px" }}>
          {TEAM.map((m, i) => <TeamCard key={m.name} member={m} index={i} />)}
        </div>
      </motion.section>

      {/* ── About the Project ───────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.4 }}
        style={{
          background: "linear-gradient(135deg, #ffffff 60%, #edf5fb 100%)",
          border: "1px solid #c8e2f5", borderRadius: "18px", padding: "44px 48px",
          boxShadow: "0 4px 24px rgba(29,109,181,0.09)",
          position: "relative", overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: "linear-gradient(90deg, #1d6db5, #38bdf8, #0891b2)", borderRadius: "18px 18px 0 0" }} />
        <div style={{ position: "absolute", top: -60, right: -60, width: 200, height: 200, background: "radial-gradient(circle, rgba(56,189,248,0.09) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
          <div style={{ width: 3, height: 24, background: "linear-gradient(180deg, #1d6db5, #38bdf8)", borderRadius: 2, flexShrink: 0 }} />
          <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#1e293b", margin: 0 }}>About This Project</h2>
          <div style={{ flex: 1, height: 1, background: "linear-gradient(90deg, #e2e8f0, transparent)" }} />
        </div>

        <p style={{ fontSize: "14.5px", color: "#475569", lineHeight: 1.85, marginBottom: 14 }}>
          This Diabetic Retinopathy Detection system uses deep learning to analyze retinal fundus
          images and classify the severity of diabetic retinopathy across five clinical stages with
          high accuracy.
        </p>
        <p style={{ fontSize: "14.5px", color: "#475569", lineHeight: 1.85, marginBottom: 14 }}>
          The goal is to assist clinicians and patients by providing AI-powered early diagnosis —
          enabling timely intervention before irreversible vision loss occurs and supporting the
          work of ophthalmologists in high-volume screening settings.
        </p>
        <p style={{ fontSize: "14.5px", color: "#475569", lineHeight: 1.85, marginBottom: 32 }}>
          Grad-CAM++ visualization highlights the specific retinal regions that influenced the
          model's prediction, providing transparency and interpretability essential for clinical
          trust and responsible AI use.
        </p>

        {/* Tech stack */}
        <div style={{ fontSize: "11.5px", fontWeight: 700, color: "#1d6db5", textTransform: "uppercase", letterSpacing: "1px", marginBottom: 14 }}>
          Technologies Used
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12, marginBottom: 32 }}>
          {TECH.map(t => (
            <div key={t.name}
              style={{
                display: "flex", alignItems: "flex-start", gap: 12,
                background: "#f8fafc", border: "1px solid #e2e8f0",
                borderRadius: "10px", padding: "14px 16px",
                transition: "all 0.15s ease",
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "#bfdbfe"; e.currentTarget.style.background = "#f0f7ff"; e.currentTarget.style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "#e2e8f0"; e.currentTarget.style.background = "#f8fafc"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <span style={{ fontSize: "20px", flexShrink: 0, lineHeight: 1.3 }}>{t.icon}</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: "13.5px", color: "#1e293b", marginBottom: 3 }}>{t.name}</div>
                <div style={{ fontSize: "12px", color: "#64748b", lineHeight: 1.5 }}>{t.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div style={{
          display: "flex", gap: 12, alignItems: "flex-start",
          background: "#f0f9ff", border: "1px solid #bae6fd",
          borderRadius: "12px", padding: "16px 20px",
          fontSize: "13.5px", color: "#475569", lineHeight: 1.8,
        }}>
          <span style={{ fontSize: "18px", flexShrink: 0 }}>ℹ️</span>
          <div>
            <strong style={{ color: "#0891b2" }}>Disclaimer: </strong>
            This system is intended for educational and research purposes only.
            It is not a substitute for professional ophthalmological diagnosis or medical advice.
          </div>
        </div>
      </motion.section>

    </div>
  );
}

export default About;