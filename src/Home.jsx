import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">

      {/* Hero */}
      <motion.section
        className="hero-section fade-in-up"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="hero-left">
          <div className="hero-eyebrow">AI-Powered Early Detection</div>
          <h1>
            AI-Based <span className="highlight">Diabetic Retinopathy</span> Screening
          </h1>
          <p className="hero-text">
            Early detection of diabetic retinopathy can prevent vision loss.
            Our deep learning system analyzes retinal fundus images and accurately
            classifies the stage of disease in seconds.
          </p>
          <button className="primary-btn hero-btn" onClick={() => navigate("/screening")}>
            Start AI Screening
            <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </motion.section>

      {/* Stats Bar */}
      <motion.div
        className="stats-bar fade-in-up delay-1"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        {[
          { value: "537M+",  label: "Adults with Diabetes Worldwide" },
          { value: "1 in 3", label: "Diabetics Develop Retinopathy" },
          { value: "77M+",   label: "Diabetics in India" },
          { value: "5",      label: "DR Stages Classified by AI" },
        ].map((s, i) => (
          <div className="stat-item" key={i}>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </motion.div>

      {/* Info Grid */}
      <div className="info-grid">
        <div className="info-panel fade-in-up delay-1">
          <img src="diabeticPanel.png" alt="Diabetes" />
          <h2>What is Diabetes?</h2>
          <p>
            Diabetes is a chronic disease where the body cannot properly regulate blood
            sugar. Insufficient insulin or insulin resistance causes glucose to accumulate,
            gradually damaging organs.
          </p>
          <p>Organs at risk:</p>
          <ul>
            <li>Heart &amp; blood vessels</li>
            <li>Kidneys</li>
            <li>Nerves</li>
            <li>Eyes (retina)</li>
          </ul>
        </div>

        <div className="info-panel fade-in-up delay-2">
          <img src="drpanel.png" alt="Diabetic Retinopathy" />
          <h2>What is Diabetic Retinopathy?</h2>
          <p>
            Diabetic Retinopathy (DR) is an eye complication caused by sustained high
            blood sugar that damages the retina's small blood vessels.
          </p>
          <p>
            In early stages, there are no symptoms. If left untreated it progresses
            to vision loss or complete blindness. Early detection is critical.
          </p>
        </div>

        <div className="info-panel fade-in-up delay-3">
          <img src="symptomsPanel.png" alt="Symptoms" />
          <h2>Symptoms &amp; Risk Factors</h2>
          <p>Many patients have no early symptoms. As DR advances:</p>
          <ul>
            <li>Blurred or patchy vision</li>
            <li>Dark spots or floaters</li>
            <li>Difficulty seeing at night</li>
            <li>Sudden loss of vision</li>
          </ul>
          <p>Risk is higher with uncontrolled blood sugar, hypertension, or long duration of diabetes.</p>
        </div>

        <div className="info-panel fade-in-up delay-4">
          <img src="aipanel.png" alt="AI System" />
          <h2>How Our AI System Works</h2>
          <p>
            Our system uses a Convolutional Neural Network (CNN) trained on retinal
            fundus images to classify DR severity across 5 stages.
          </p>
          <ul>
            <li>Identifies DR stage (0 – 4)</li>
            <li>Provides confidence percentage</li>
            <li>Grad-CAM++ highlights affected regions</li>
          </ul>
        </div>
      </div>

      {/* Analysis Section */}
      <section className="analysis-section">
        <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "20px" }}>
          <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, transparent, #d0e8f5)" }} />
          <h2 style={{ margin: 0, whiteSpace: "nowrap" }}>India &amp; Worldwide Diabetes Analysis</h2>
          <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, #d0e8f5, transparent)" }} />
        </div>
        <div className="analysis-grid">
          <div className="analysis-card fade-in-up delay-2">
            <img src="worldwidePanel.jpeg" alt="World Map" />
            <h3>Worldwide Situation</h3>
            <p>Over 537 million adults live with diabetes globally — a number projected to rise sharply over the next decade.</p>
            <p>Approximately 1 in 3 diabetic patients develop some form of retinopathy, making DR a leading cause of preventable blindness.</p>
          </div>
          <div className="analysis-card fade-in-up delay-3">
            <img src="indianPanel.png" alt="India Map" />
            <h3>Situation in India</h3>
            <p>India is often called the "Diabetes Capital of the World" with over 77 million affected individuals.</p>
            <p>Urban lifestyle, dietary habits, and limited screening access mean many patients remain undiagnosed until advanced stages.</p>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;
