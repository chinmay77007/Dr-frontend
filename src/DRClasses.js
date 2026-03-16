import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./App.css";

const stageColors   = ["#16a34a", "#65a30d", "#b45309", "#c2410c", "#dc2626"];
const stageColorsBg = ["#f0fdf4", "#f7fee7", "#fffbeb", "#fff7ed", "#fef2f2"];
const stageBorder   = ["#bbf7d0", "#d9f99d", "#fde68a", "#fed7aa", "#fecaca"];

const cards = [
  {
    img: "/Samples/normal.png", alt: "No DR – Normal Retina",
    title: "Class 0: No DR", subtitle: "Normal", level: 0,
    signs: "Healthy retina with no visible lesions.",
    symptoms: "Usually none — vision is entirely normal.",
    changes: "Normal red-orange background, clear blood vessels, no abnormalities.",
    action: "Maintain blood sugar control. Routine annual eye examination is sufficient.",
    actionClass: "green",
  },
  {
    img: "/Samples/mild.png", alt: "Mild DR",
    title: "Class 1: Mild NPDR", subtitle: "Mild Non-Proliferative", level: 1,
    signs: "Few microaneurysms (tiny red dots) visible on the retina.",
    symptoms: "Usually asymptomatic, or mild blur in vision.",
    changes: "Small red dots on retina; otherwise mostly normal appearance.",
    action: "Monitor closely and control blood glucose. Follow-up within 6–12 months.",
    actionClass: "yellow",
  },
  {
    img: "/Samples/moderate.png", alt: "Moderate DR",
    title: "Class 2: Moderate DR", subtitle: "Moderate", level: 2,
    signs: "Microaneurysms, blot hemorrhages, and early exudates present.",
    symptoms: "Blurred or patchy vision; may notice floaters.",
    changes: "Multiple red or dark spots, small yellowish deposits visible on retina.",
    action: "Refer to ophthalmologist. Detailed retinal imaging is recommended.",
    actionClass: "orange",
  },
  {
    img: "/Samples/severe.png", alt: "Severe DR",
    title: "Class 3: Severe DR", subtitle: "Severe", level: 3,
    signs: "Numerous hemorrhages, cotton-wool spots, venous beading.",
    symptoms: "Vision disruption, floaters, blurred or patchy vision.",
    changes: "Many red or dark blotches, white fluffy patches, distorted or beaded vessels.",
    action: "Urgent referral to retina specialist. Laser therapy or injections may be required.",
    actionClass: "red",
  },
  {
    img: "/Samples/proliferative.png", alt: "Proliferative DR",
    title: "Class 4: Proliferative DR", subtitle: "Proliferative", level: 4,
    signs: "Neovascularization — new fragile vessels that bleed into the vitreous.",
    symptoms: "Severe vision loss, persistent floaters, dark shadows in vision.",
    changes: "New abnormal blood vessels, vitreous hemorrhage, retina may appear scarred or cloudy.",
    action: "Immediate treatment required — laser photocoagulation, anti-VEGF injections, or vitrectomy.",
    actionClass: "dark-red",
  },
];

/* ── Modal ─────────────────────────────────────────────────── */
function StageModal({ card, onClose }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const color   = stageColors[card.level];
  const colorBg = stageColorsBg[card.level];
  const border  = stageBorder[card.level];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 2000,
        background: "rgba(15,37,64,0.65)",
        backdropFilter: "blur(5px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "20px",
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.93, y: 28 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ duration: 0.28, ease: [0.34, 1.1, 0.64, 1] }}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#ffffff",
          borderRadius: "18px",
          width: "100%", maxWidth: "700px",
          maxHeight: "90vh", overflowY: "auto",
          boxShadow: "0 24px 64px rgba(0,0,0,0.25)",
          border: `1px solid ${border}`,
          borderTop: `4px solid ${color}`,
        }}
      >
        {/* Header */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "18px 22px 14px",
          borderBottom: "1px solid #e2e8f0",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ width: 12, height: 12, borderRadius: "50%", background: color }} />
            <div>
              <div style={{ fontWeight: 700, fontSize: "16px", color: "#1e293b" }}>{card.title}</div>
              <div style={{ fontSize: "12px", color: "#94a3b8", marginTop: "1px" }}>{card.subtitle}</div>
            </div>
          </div>
          <button onClick={onClose} style={{
            width: 32, height: 32, borderRadius: "8px",
            border: "1px solid #e2e8f0", background: "#f8fafc",
            cursor: "pointer", display: "flex", alignItems: "center",
            justifyContent: "center", fontSize: "16px", color: "#64748b",
          }}>✕</button>
        </div>

        {/* Full eye image on dark background */}
        <div style={{
          background: "#0a1628",
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: "28px 24px", minHeight: "300px",
        }}>
          <img
            src={card.img} alt={card.alt}
            style={{
              maxWidth: "100%", maxHeight: "360px",
              objectFit: "contain", borderRadius: "8px", display: "block",
            }}
          />
        </div>

        {/* Clinical info */}
        <div style={{ padding: "22px 24px" }}>
          {[
            { label: "Signs & Lesions",     value: card.signs    },
            { label: "Typical Symptoms",    value: card.symptoms },
            { label: "Visible Eye Changes", value: card.changes  },
          ].map((row) => (
            <div key={row.label} style={{
              display: "flex", gap: "14px",
              padding: "11px 0", borderBottom: "1px solid #f1f5f9",
            }}>
              <div style={{
                minWidth: "155px", fontSize: "11.5px", fontWeight: 600,
                color: "#94a3b8", textTransform: "uppercase",
                letterSpacing: "0.6px", paddingTop: "1px", flexShrink: 0,
              }}>{row.label}</div>
              <div style={{ fontSize: "13.5px", color: "#475569", lineHeight: 1.65 }}>{row.value}</div>
            </div>
          ))}

          {/* Action */}
          <div style={{
            marginTop: "18px", background: colorBg,
            border: `1px solid ${border}`, borderRadius: "10px",
            padding: "14px 16px", display: "flex", gap: "10px", alignItems: "flex-start",
          }}>
            <span style={{ fontSize: "18px", flexShrink: 0 }}>
              {card.level <= 1 ? "✅" : card.level === 2 ? "⚠️" : "🚨"}
            </span>
            <div>
              <div style={{
                fontSize: "11px", fontWeight: 700, textTransform: "uppercase",
                letterSpacing: "0.8px", color: color, marginBottom: "4px",
              }}>Recommended Action</div>
              <div style={{ fontSize: "13.5px", color: "#475569", lineHeight: 1.65 }}>{card.action}</div>
            </div>
          </div>

          <p style={{
            fontSize: "11.5px", color: "#94a3b8", fontStyle: "italic",
            textAlign: "center", marginTop: "16px",
          }}>
            For educational purposes only. Not a substitute for professional medical diagnosis.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── Main Page ─────────────────────────────────────────────── */
function DRClasses() {
  const [selectedCard, setSelectedCard] = useState(null);

  return (
    <div className="dr-page">

      <motion.div
        className="dr-intro-section"
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <h1>Diabetic Retinopathy — Stages, Symptoms & Recommended Actions</h1>
        <p className="dr-intro">
          Diabetic retinopathy (DR) is retinal damage caused by sustained high blood sugar.
          Severity is graded by visible lesions such as microaneurysms, haemorrhages, exudates,
          and neovascularization.{" "}
          <strong style={{ color: "#0891b2" }}>Click any stage card</strong> to view the full retinal image and clinical details.
        </p>
      </motion.div>

      <motion.div
        className="lesions-section"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
      >
        <div className="lesions-image">
          <img src="/legionsinfo.jpg" alt="DR Lesions Overview" />
        </div>
        <div className="lesions-text">
          <h2>Retinal Lesions in Diabetic Retinopathy</h2>
          <ul>
            <li><strong>Microaneurysms (MAs):</strong> Tiny red dots smaller than 125 µm — the earliest sign of DR.</li>
            <li><strong>Hemorrhages (HMs):</strong> Larger bleeding spots (&gt;125 µm). Flame hemorrhages are superficial; blot hemorrhages are deeper.</li>
            <li><strong>Hard Exudates (HE):</strong> Yellowish lipid and protein deposits leaking from blood vessels.</li>
            <li><strong>Soft Exudates (SE):</strong> White "cotton-wool" patches from localized retinal ischemia.</li>
          </ul>
        </div>
      </motion.div>

      {/* Click hint */}
      <div style={{
        textAlign: "center", marginBottom: "14px",
        fontSize: "13px", color: "#94a3b8",
        display: "flex", alignItems: "center", justifyContent: "center", gap: "6px",
      }}>
        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5" />
        </svg>
        Click a card to view full retinal image
      </div>

      {/* Cards */}
      {cards.map((card, i) => (
        <motion.div
          key={card.title}
          className="dr-card"
          style={{ cursor: "pointer", userSelect: "none" }}
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.06 }}
          onClick={() => setSelectedCard(card)}
        >
          {/* Thumbnail with hover overlay */}
          <div style={{ position: "relative", flexShrink: 0, width: "170px", height: "115px" }}>
            <img
              src={card.img} alt={card.alt}
              style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "6px", border: "1px solid #e2e8f0", display: "block" }}
            />
            <div className="card-img-overlay">
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
              </svg>
              <span style={{ fontSize: "12px", fontWeight: 600, color: "white" }}>View Full</span>
            </div>
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px", flexWrap: "wrap" }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: stageColors[card.level], flexShrink: 0, display: "inline-block" }} />
              <h2 style={{ margin: 0 }}>{card.title}</h2>
              <span style={{
                marginLeft: "auto", fontSize: "11px", fontWeight: 600,
                color: stageColors[card.level], background: stageColorsBg[card.level],
                border: `1px solid ${stageBorder[card.level]}`,
                padding: "2px 9px", borderRadius: "20px",
              }}>Level {card.level}</span>
            </div>
            <p><strong>Signs & Lesions:</strong> {card.signs}</p>
            <p><strong>Typical Symptoms:</strong> {card.symptoms}</p>
            <p><strong>Visible Eye Changes:</strong> {card.changes}</p>
            <span className={`action ${card.actionClass}`}>{card.action}</span>
          </div>
        </motion.div>
      ))}

      {/* Modal */}
      <AnimatePresence>
        {selectedCard && (
          <StageModal card={selectedCard} onClose={() => setSelectedCard(null)} />
        )}
      </AnimatePresence>

      <style>{`
        .card-img-overlay {
          position: absolute; inset: 0; border-radius: 6px;
          background: rgba(15,37,64,0.5);
          display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: 4px;
          opacity: 0; transition: opacity 0.18s ease;
        }
        .dr-card:hover .card-img-overlay { opacity: 1; }
        .dr-card:hover { border-color: #bae6fd !important; }
      `}</style>
    </div>
  );
}

export default DRClasses;
