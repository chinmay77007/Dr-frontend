import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

function UploadZone({ label, accept, onFile }) {
  const ref = useRef();
  return (
    <div
      onClick={() => ref.current.click()}
      style={{
        border: "2px dashed #cbd5e1", borderRadius: "12px",
        padding: "40px 20px", textAlign: "center", cursor: "pointer",
        background: "#f8fafc", transition: "all 0.18s ease",
        display: "flex", flexDirection: "column", alignItems: "center", gap: "8px",
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = "#1d6db5"; e.currentTarget.style.background = "#f0f7ff"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "#cbd5e1"; e.currentTarget.style.background = "#f8fafc"; }}
    >
      <input ref={ref} type="file" accept={accept} style={{ display: "none" }}
        onChange={e => onFile && onFile(e.target.files[0])} />
      <div style={{
        width: 48, height: 48, borderRadius: "12px",
        background: "linear-gradient(135deg, #e0f2fe, #bae6fd)",
        border: "1px solid #7dd3fc",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "22px",
      }}>+</div>
      <div style={{ fontSize: "13.5px", fontWeight: 600, color: "#1d6db5" }}>{label}</div>
      <div style={{ fontSize: "12px", color: "#94a3b8" }}>Click to browse</div>
    </div>
  );
}

function CertCard({ title, src, onRemove }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
      style={{
        background: "#fff", border: "1px solid #e2e8f0",
        borderRadius: "12px", overflow: "hidden",
        boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
        transition: "all 0.18s ease", position: "relative",
      }}
      whileHover={{ y: -3, boxShadow: "0 8px 24px rgba(29,109,181,0.12)", borderColor: "#bfdbfe" }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "linear-gradient(90deg, #1d6db5, #38bdf8)" }} />
      <img src={src} alt={title} style={{ width: "100%", height: "180px", objectFit: "cover", display: "block" }} />
      <div style={{ padding: "14px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontWeight: 600, fontSize: "13.5px", color: "#1e293b", flex: 1, marginRight: 8, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{title}</div>
        <button onClick={onRemove} style={{
          width: 26, height: 26, borderRadius: "6px", border: "1px solid #e2e8f0",
          background: "#f8fafc", color: "#94a3b8", cursor: "pointer", fontSize: "13px",
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
        }}>✕</button>
      </div>
    </motion.div>
  );
}

function SponsorCard({ name, src, onRemove }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
      style={{
        background: "#fff", border: "1px solid #e2e8f0",
        borderRadius: "12px", padding: "22px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
        transition: "all 0.18s ease", position: "relative",
        display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "10px",
      }}
      whileHover={{ y: -3, boxShadow: "0 8px 24px rgba(29,109,181,0.12)", borderColor: "#bfdbfe" }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "linear-gradient(90deg, #b45309, #fbbf24)" }} />
      {src
        ? <img src={src} alt={name} style={{ width: "100%", height: "120px", objectFit: "contain", borderRadius: "8px", border: "1px solid #e2e8f0", padding: "8px", background: "#f8fafc" }} />
        : <div style={{ width: 56, height: 56, borderRadius: "12px", background: "linear-gradient(135deg, #fffbeb, #fde68a)", border: "1px solid #fcd34d", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "26px" }}>🏢</div>
      }
      <div style={{ fontWeight: 700, fontSize: "14px", color: "#1e293b" }}>{name}</div>
      <button onClick={onRemove} style={{
        fontSize: "11.5px", color: "#94a3b8", background: "transparent",
        border: "1px solid #e2e8f0", borderRadius: "6px", padding: "4px 10px",
        cursor: "pointer", marginTop: "auto",
      }}>Remove</button>
    </motion.div>
  );
}

function GalleryItem({ caption, type, src, onRemove }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
      style={{
        background: "#fff", border: "1px solid #e2e8f0",
        borderRadius: "12px", overflow: "hidden",
        boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
        transition: "all 0.18s ease", position: "relative",
      }}
      whileHover={{ y: -3, boxShadow: "0 8px 24px rgba(29,109,181,0.12)", borderColor: "#bfdbfe" }}
    >
      {type === "video"
        ? <video src={src} controls style={{ width: "100%", height: "160px", objectFit: "cover", display: "block", background: "#0a1628" }} />
        : <img src={src} alt={caption} style={{ width: "100%", height: "160px", objectFit: "cover", display: "block" }} />
      }
      <div style={{ padding: "12px 14px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontSize: "12.5px", fontWeight: 500, color: "#475569", flex: 1, marginRight: 8, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{caption}</div>
        <button onClick={onRemove} style={{
          width: 26, height: 26, borderRadius: "6px", border: "1px solid #e2e8f0",
          background: "#f8fafc", color: "#94a3b8", cursor: "pointer", fontSize: "13px",
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
        }}>✕</button>
      </div>
    </motion.div>
  );
}

const TABS = ["Certificates", "Sponsorships", "Gallery"];

export default function Appreciation() {
  const [activeTab, setActiveTab] = useState("Certificates");
  const [certs, setCerts]     = useState([]);
  const [sponsors, setSponsors] = useState([]);
  const [gallery, setGallery]  = useState([]);

  const addCert = (file) => {
    if (!file) return;
    setCerts(p => [...p, { id: Date.now(), title: file.name.replace(/\.[^.]+$/, ""), src: URL.createObjectURL(file) }]);
  };

  const addSponsor = (file) => {
    if (!file) return;
    setSponsors(p => [...p, { id: Date.now(), name: file.name.replace(/\.[^.]+$/, ""), src: URL.createObjectURL(file) }]);
  };

  const addGallery = (file) => {
    if (!file) return;
    const type = file.type.startsWith("video") ? "video" : "image";
    setGallery(p => [...p, { id: Date.now(), type, caption: file.name.replace(/\.[^.]+$/, ""), src: URL.createObjectURL(file) }]);
  };

  const counts = { Certificates: certs.length, Sponsorships: sponsors.length, Gallery: gallery.length };

  return (
    <div style={{ maxWidth: "1060px", margin: "0 auto", padding: "44px 24px 72px", fontFamily: "'Inter','Segoe UI',sans-serif" }}>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}
        style={{
          background: "linear-gradient(135deg, #0f2540 0%, #1a3a5c 55%, #1d6db5 100%)",
          borderRadius: "18px", padding: "44px 48px",
          marginBottom: "28px", textAlign: "center",
          boxShadow: "0 8px 32px rgba(15,37,64,0.28)",
          position: "relative", overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", top: -60, right: -60, width: 220, height: 220, background: "radial-gradient(circle, rgba(56,189,248,0.15) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          fontSize: "11px", fontWeight: 700, letterSpacing: "1px",
          textTransform: "uppercase", color: "#7dd3fc",
          background: "rgba(255,255,255,0.08)", border: "1px solid rgba(125,211,252,0.25)",
          padding: "5px 14px", borderRadius: "20px", marginBottom: 16,
          position: "relative", zIndex: 1,
        }}>Recognition & Achievements</div>

        <h1 style={{
          fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 700,
          color: "#fff", letterSpacing: "-0.4px", marginBottom: 12,
          position: "relative", zIndex: 1,
        }}>Appreciation Wall</h1>
        <p style={{
          fontSize: "14px", color: "rgba(255,255,255,0.62)",
          maxWidth: "480px", margin: "0 auto", lineHeight: 1.75,
          position: "relative", zIndex: 1,
        }}>
          Upload your certificates, sponsorship letters, and gallery photos or videos.
        </p>

        {/* Stats */}
        <div style={{
          display: "flex", justifyContent: "center", gap: "48px",
          marginTop: "32px", paddingTop: "24px",
          borderTop: "1px solid rgba(255,255,255,0.1)",
          flexWrap: "wrap", position: "relative", zIndex: 1,
        }}>
          {TABS.map(t => (
            <div key={t} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "28px", fontWeight: 700, color: "#fff", lineHeight: 1, marginBottom: 4 }}>{counts[t]}</div>
              <div style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.5)", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.5px" }}>{t}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Tabs */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.4 }}>
        <div style={{
          display: "flex", gap: "4px", marginBottom: "22px",
          background: "#f8fafc", border: "1px solid #e2e8f0",
          borderRadius: "10px", padding: "4px", width: "fit-content",
        }}>
          {TABS.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              padding: "9px 22px", borderRadius: "7px",
              border: "none", cursor: "pointer",
              fontSize: "13.5px", fontWeight: 600,
              fontFamily: "inherit",
              background: activeTab === tab ? "linear-gradient(135deg, #1d6db5, #2980c8)" : "transparent",
              color: activeTab === tab ? "#fff" : "#64748b",
              transition: "all 0.18s ease",
              boxShadow: activeTab === tab ? "0 2px 8px rgba(29,109,181,0.25)" : "none",
            }}>
              {tab}
              {counts[tab] > 0 && (
                <span style={{
                  marginLeft: 7, fontSize: "11px", fontWeight: 700,
                  background: activeTab === tab ? "rgba(255,255,255,0.25)" : "#e2e8f0",
                  color: activeTab === tab ? "#fff" : "#64748b",
                  padding: "1px 7px", borderRadius: "10px",
                }}>{counts[tab]}</span>
              )}
            </button>
          ))}
        </div>

        {/* ── Certificates ── */}
        {activeTab === "Certificates" && (
          <AnimatePresence>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "16px" }}>
              {certs.map(c => (
                <CertCard key={c.id} title={c.title} src={c.src} onRemove={() => setCerts(p => p.filter(x => x.id !== c.id))} />
              ))}
              <UploadZone label="Add Certificate" accept="image/*,.pdf" onFile={addCert} />
            </div>
          </AnimatePresence>
        )}

        {/* ── Sponsorships ── */}
        {activeTab === "Sponsorships" && (
          <AnimatePresence>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "16px" }}>
              {sponsors.map(s => (
                <SponsorCard key={s.id} name={s.name} src={s.src} onRemove={() => setSponsors(p => p.filter(x => x.id !== s.id))} />
              ))}
              <UploadZone label="Add Sponsorship Letter / Logo" accept="image/*,.pdf" onFile={addSponsor} />
            </div>
          </AnimatePresence>
        )}

        {/* ── Gallery ── */}
        {activeTab === "Gallery" && (
          <AnimatePresence>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "16px" }}>
              {gallery.map(g => (
                <GalleryItem key={g.id} caption={g.caption} type={g.type} src={g.src} onRemove={() => setGallery(p => p.filter(x => x.id !== g.id))} />
              ))}
              <UploadZone label="Add Photo or Video" accept="image/*,video/*" onFile={addGallery} />
            </div>
          </AnimatePresence>
        )}
      </motion.div>
    </div>
  );
}