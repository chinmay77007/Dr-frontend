import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const stageColors = ["#16a34a", "#65a30d", "#b45309", "#c2410c", "#dc2626"];
const stageColorsBg = ["#f0fdf4", "#f7fee7", "#fffbeb", "#fff7ed", "#fef2f2"];
const stages = ["No DR", "Mild", "Moderate", "Severe", "Proliferative DR"];

const stageInfo = {
  "No DR":            { level: 0, description: "No visible signs of diabetic retinopathy. The retina appears healthy with no identifiable lesions." },
  "Mild":             { level: 1, description: "Microaneurysms are present. Early-stage retinal changes with minimal clinical impact." },
  "Moderate":         { level: 2, description: "Increased microaneurysms and hemorrhages. Disease is progressing and ophthalmologist review is recommended." },
  "Severe":           { level: 3, description: "Extensive hemorrhages, cotton-wool spots, and vascular abnormalities. Urgent specialist referral is indicated." },
  "Proliferative DR": { level: 4, description: "Advanced stage with neovascularization. Immediate treatment is essential to prevent severe vision loss." },
};

const stageActions = [
  "Maintain blood sugar control. Annual routine eye examination is sufficient.",
  "Close monitoring recommended. Follow-up with ophthalmologist within 6–12 months.",
  "Refer to ophthalmologist. Detailed retinal imaging is recommended.",
  "Urgent referral to retina specialist. Laser therapy or anti-VEGF injections may be required.",
  "Immediate treatment required — laser photocoagulation, anti-VEGF injections, or vitrectomy.",
];

function Screening() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [originalImage, setOriginalImage] = useState(null);
  const [gradcamImage, setGradcamImage] = useState(null);
  const [prediction, setPrediction] = useState("");
  const [confidence, setConfidence] = useState(0);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef();

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setSelectedFile(file);
    setOriginalImage(URL.createObjectURL(file));
    setPrediction(""); setConfidence(0); setGradcamImage(null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      setSelectedFile(file);
      setOriginalImage(URL.createObjectURL(file));
      setPrediction(""); setConfidence(0); setGradcamImage(null);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;
    const formData = new FormData();
    formData.append("file", selectedFile);
    setLoading(true);
    try {
      const response = await fetch((process.env.REACT_APP_API_URL || "http://127.0.0.1:5000") + "/predict", { method: "POST", body: formData });
      const data = await response.json();
      setPrediction(data.prediction);
      setConfidence((data.confidence * 100).toFixed(2));
      setGradcamImage(data.gradcam_url);
    } catch (err) {
      console.error("Prediction error:", err);
    }
    setLoading(false);
  };

  const handleReset = () => {
    setSelectedFile(null); setOriginalImage(null);
    setGradcamImage(null); setPrediction(""); setConfidence(0);
  };

  const level = stageInfo[prediction]?.level;
  const severityColor = stageColors[level];
  const confidenceColor = confidence >= 75 ? "#16a34a" : confidence >= 50 ? "#b45309" : "#dc2626";

  return (
    <motion.div
      className="screening-wrapper"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}
    >
      {/* Header */}
      <div className="intro-card fade-in-up">
        <h1>AI-Based Diabetic Retinopathy Screening</h1>
        <p>
          Upload a retinal fundus image to detect the stage of Diabetic Retinopathy.
          The model provides a classification and Grad-CAM++ visualization of the
          regions influencing the prediction.
        </p>
      </div>

      {/* Upload Zone */}
      <motion.div
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.4 }}
        style={{
          border: originalImage ? "1px solid #bae6fd" : "2px dashed #cbd5e1",
          borderRadius: "14px", padding: originalImage ? "20px" : "48px 36px",
          textAlign: "center", cursor: "default",
          transition: "all 0.18s ease",
          background: originalImage ? "#f0f9ff" : "#ffffff",
          marginBottom: "20px",
        }}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
      >
        {!originalImage ? (
          <>
            <div style={{
              width: 52, height: 52, background: "#e0f2fe",
              border: "1px solid #bae6fd", borderRadius: "12px",
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 16px", fontSize: "24px",
            }}>👁️</div>
            <div style={{ fontWeight: 600, fontSize: "15px", color: "#1e293b", marginBottom: "6px" }}>
              Drop your retinal image here
            </div>
            <div style={{ fontSize: "13px", color: "#94a3b8", marginBottom: "20px" }}>
              Supports JPG, PNG · Fundus photography recommended
            </div>
            <label style={{
              display: "inline-flex", alignItems: "center", gap: "6px",
              fontSize: "13.5px", fontWeight: "600", color: "#0891b2",
              background: "#e0f2fe", border: "1px solid #bae6fd",
              borderRadius: "8px", padding: "9px 18px", cursor: "pointer",
            }}>
              <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              Browse Files
              <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" style={{ display: "none" }} />
            </label>
          </>
        ) : (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "14px", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{
                width: 42, height: 42, background: "#e0f2fe", border: "1px solid #bae6fd",
                borderRadius: "9px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px",
              }}>🖼️</div>
              <div style={{ textAlign: "left" }}>
                <div style={{ fontWeight: 600, fontSize: "14px", color: "#1e293b" }}>{selectedFile?.name}</div>
                <div style={{ fontSize: "12px", color: "#94a3b8", marginTop: "2px" }}>
                  {selectedFile ? (selectedFile.size / 1024).toFixed(1) + " KB" : ""} · Ready for analysis
                </div>
              </div>
            </div>
            <button onClick={(e) => { e.stopPropagation(); handleReset(); }} style={{
              background: "transparent", border: "1px solid #e2e8f0",
              color: "#64748b", borderRadius: "6px", padding: "6px 13px",
              cursor: "pointer", fontSize: "12.5px", fontWeight: "500",
            }}>Reset</button>
          </div>
        )}
      </motion.div>

      {/* Analyze Button */}
      <div style={{ textAlign: "center", marginBottom: "32px" }}>
        <motion.button
          className="btn analyze-btn"
          onClick={handleAnalyze}
          disabled={!originalImage || loading}
          whileHover={originalImage && !loading ? { scale: 1.02 } : {}}
          whileTap={originalImage && !loading ? { scale: 0.98 } : {}}
        >
          {loading ? (
            <>
              <span style={{
                width: "15px", height: "15px",
                border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff",
                borderRadius: "50%", display: "inline-block",
                animation: "spin 0.7s linear infinite",
              }} />
              Analyzing...
            </>
          ) : (
            <>
              <svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" /><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35" />
              </svg>
              Run AI Screening
            </>
          )}
        </motion.button>
      </div>

      {/* Images */}
      <AnimatePresence>
        {originalImage && (
          <motion.div className="image-section"
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
          >
            <motion.div className="image-box" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
              <h3>Original Fundus Image</h3>
              <img src={originalImage} alt="Original fundus" />
            </motion.div>
            {prediction && gradcamImage && (
              <motion.div className="image-box" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
                <h3>AI Focus Map — Grad-CAM++</h3>
                <img src={gradcamImage} alt="Grad-CAM heatmap" />
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results */}
      <AnimatePresence>
        {prediction && (
          <motion.div
            className="result-main-container"
            style={{ maxWidth: "880px" }}
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Title */}
            <div style={{ textAlign: "center", marginBottom: "28px", paddingBottom: "20px", borderBottom: "1px solid #e2e8f0" }}>
              <div style={{ fontSize: "11px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "1px", color: "#94a3b8", marginBottom: "8px" }}>
                Analysis Result
              </div>
              <h2 style={{ fontSize: "24px", fontWeight: "700", color: "#0f2540", marginBottom: "4px" }}>
                {prediction}
                <span style={{
                  marginLeft: "12px", fontSize: "13px", fontWeight: "600",
                  color: severityColor, background: stageColorsBg[level],
                  padding: "3px 10px", borderRadius: "20px", verticalAlign: "middle",
                }}>Level {level}</span>
              </h2>
              <div style={{ fontSize: "12.5px", color: "#94a3b8" }}>{new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>

              {/* Severity Scale */}
              <div className="predicted-stage-wrapper">
                <div className="section-heading">Severity Scale</div>
                <div className="severity-bar-full">
                  {stages.map((stage, i) => (
                    <div key={stage} className="severity-segment">
                      <div className="severity-color" style={{
                        background: stageColors[i],
                        opacity: i === level ? 1 : 0.2,
                        outline: i === level ? `2px solid ${stageColors[i]}` : "none",
                        outlineOffset: "2px",
                      }} />
                      {i === level && <div className="arrow-up">▲</div>}
                      <span className="severity-label" style={{
                        color: i === level ? stageColors[i] : "#94a3b8",
                        fontWeight: i === level ? 700 : 400,
                      }}>{stage}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Confidence */}
              <div className="confidence-block">
                <div className="section-heading">Model Confidence</div>
                <div style={{ display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>
                  <div style={{ flex: 1, minWidth: "180px" }}>
                    <div style={{ width: "100%", height: "8px", background: "#e2e8f0", borderRadius: "4px", overflow: "hidden" }}>
                      <motion.div
                        style={{ height: "100%", borderRadius: "4px", background: confidenceColor }}
                        initial={{ width: 0 }}
                        animate={{ width: `${confidence}%` }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                      />
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginTop: "4px" }}>
                      <span style={{ fontSize: "11px", color: "#94a3b8" }}>0%</span>
                      <span style={{ fontSize: "11px", color: "#94a3b8" }}>100%</span>
                    </div>
                  </div>
                  <div style={{ fontSize: "28px", fontWeight: "700", color: confidenceColor, lineHeight: 1, minWidth: "70px" }}>
                    {confidence}%
                  </div>
                </div>
              </div>

              {/* Clinical info */}
              <div className="clinical-block">
                <div className="section-heading">Clinical Explanation</div>
                <p style={{ fontSize: "13.5px", color: "#475569", lineHeight: "1.75", marginBottom: "14px" }}>
                  {stageInfo[prediction]?.description}
                </p>
                <div style={{
                  display: "flex", alignItems: "flex-start", gap: "10px",
                  background: stageColorsBg[level],
                  border: `1px solid ${stageColors[level]}33`,
                  borderRadius: "8px", padding: "12px 14px",
                }}>
                  <span style={{ fontSize: "16px", flexShrink: 0, marginTop: "1px" }}>
                    {level <= 1 ? "✅" : level === 2 ? "⚠️" : "🚨"}
                  </span>
                  <div>
                    <div style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.8px", color: stageColors[level], marginBottom: "3px" }}>
                      Recommended Action
                    </div>
                    <div style={{ fontSize: "13px", color: "#475569" }}>{stageActions[level]}</div>
                  </div>
                </div>
                <p style={{ fontSize: "11.5px", color: "#94a3b8", fontStyle: "italic", marginTop: "14px", textAlign: "center" }}>
                  For educational and research purposes only. This is not a medical diagnosis. Please consult a qualified ophthalmologist.
                </p>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </motion.div>
  );
}

export default Screening;
