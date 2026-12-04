import React, { useState } from "react";
import "./App.css";
import BrainModel from "./BrainModel";
import Assessment from "./pages/Assessment";
import Results from "./pages/Results";
import AssessmentHistory from "./pages/AssessmentHistory";

const initialForm = {
  gender: "",
  age: "",
  hypertension: "",
  heart_disease: "",
  ever_married: "",
  work_type: "",
  Residence_type: "",
  avg_glucose_level: "",
  bmi: "",
  smoking_status: "",
};

function App() {
  const [page, setPage] = useState("home");
  const [history, setHistory] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [explanations, setExplanations] = useState([]);
  const [error, setError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const goToSection = (id) => {
    setPage("home");
    setMenuOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  const openAssessment = () => {
  setPage("assessment");
  setFormData(initialForm);
  setMenuOpen(false);
  setResult(null);
  setExplanations([]);
  setError("");
  window.scrollTo({ top: 0, behavior: "smooth" });
};
const openHistory = () => {
  setPage("history");
  window.scrollTo({ top: 0, behavior: "smooth" });
};
  const handleChange = (e) => {
  const { name, value } = e.target;

  setFormData((prevData) => ({
    ...prevData,
    [name]: value
  }));
};


const handleSubmit = async (event) => {
  event.preventDefault();
  setLoading(true);
  setError("");
  setResult(null);

  const payload = {
    ...formData,
    age: Number(formData.age),
    hypertension: Number(formData.hypertension),
    heart_disease: Number(formData.heart_disease),
    avg_glucose_level: Number(formData.avg_glucose_level),
    bmi: Number(formData.bmi),
  };

  try {
    const response = await fetch(
      "https://strokeguard-c44b.onrender.com/predict",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to process the assessment.");
    }

    setResult(data.stroke);
    setExplanations(data.explanations || []);

    // Save assessment in Supabase through Flask backend
    try {
      const saveResponse = await fetch(
        "https://strokeguard-c44b.onrender.com/save-assessment",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            patient_data: payload,
            prediction: data.stroke,
            explanations: data.explanations || [],
          }),
        }
      );

      if (!saveResponse.ok) {
        console.error("Assessment history could not be saved.");
      } else {
        console.log("Assessment saved successfully!");
      }
    } catch (saveError) {
      console.error("History save error:", saveError);
    }

    setPage("results");
    window.scrollTo({ top: 0, behavior: "smooth" });

  } catch (err) {
    setError(
      err.message === "Failed to fetch"
        ? "Could not connect to the prediction server. Please make sure the Flask backend is running."
        : err.message
    );
  } finally {
    setLoading(false);
  }
};


  const nav = (
    <>
      <button className="nav-link" onClick={() => goToSection("home")}>Home</button>
      <button className="nav-link" onClick={() => goToSection("about")}>About</button>
      <button className="nav-link" onClick={() => goToSection("how-it-works")}>How It Works</button>
      <button className="nav-link" onClick={() => goToSection("technology")}>Technology</button>
    </>
  );

  return (
    <div className="site-shell">
      <header className="site-header">
        <button className="brand" onClick={() => goToSection("home")} aria-label="StrokeGuard AI home">
          <span className="brand-mark">✳</span>
          <span>STROKEGUARD <b>AI</b></span>
        </button>

        <nav className={`desktop-nav ${menuOpen ? "is-open" : ""}`}>
          {nav}
          <button className="mobile-cta" onClick={openAssessment}>Start Assessment <span>→</span></button>
        </nav>

        <button className="header-cta" onClick={openAssessment}>Start Assessment <span>→</span></button>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </header>

      {page === "home" ? (
        <main>
          <section className="hero-section" id="home">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-dot" /> AI-POWERED HEALTHCARE INTELLIGENCE</div>
              <h1>Predict Earlier.<br /><span>Protect Lives.</span></h1>
              <p className="hero-description">
                An intelligent machine learning-powered platform that analyzes
                patient health indicators to identify potential brain stroke risk
                and support early screening.
              </p>
              <div className="hero-actions">
                <button className="primary-button" onClick={openAssessment}>Start Risk Assessment <span>→</span></button>
                <button className="secondary-button" onClick={() => goToSection("how-it-works")}>Discover How It Works</button>
              </div>
              <div className="trust-points">
                <span>✓ Machine Learning Powered</span>
                <span>✓ Data-Driven Analysis</span>
                <span>✓ Explainable Predictions</span>
              </div>
            </div>

            <div className="hero-art" aria-label="Decorative medical brain illustration">
              <div className="art-top-label"><span>✳</span> NEURAL INTELLIGENCE</div>
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="brain-glow" />
              <BrainModel />
              <div className="art-caption">
                <span className="caption-icon">✳</span>
                <span><b>Insight beyond the surface</b><small>Patient indicators. Meaningful insights.</small></span>
              </div>
              <div className="art-footnote">ILLUSTRATIVE VISUALIZATION · NOT A DIAGNOSTIC SCAN</div>
            </div>
          </section>

          <section className="insights-section section-wrap" id="about">
            <div className="section-heading split-heading">
              <div>
                <div className="eyebrow">A CLEARER PICTURE OF RISK</div>
                <h2>Smarter Insights for<br />Better Health Decisions</h2>
              </div>
              <p>
                Early identification of stroke risk factors can support timely
                medical evaluation. Turn patient health information into clear,
                considered insights for the next conversation about care.
              </p>
            </div>
            <div className="insight-cards">
              <article className="insight-card">
                <span className="card-icon">✧</span><span className="card-number">01</span>
                <h3>Intelligent Prediction</h3><p>Machine learning analyzes patient information.</p>
              </article>
              <article className="insight-card">
                <span className="card-icon">⌘</span><span className="card-number">02</span>
                <h3>Risk Factor Analysis</h3><p>Understand important contributing health indicators.</p>
              </article>
              <article className="insight-card">
                <span className="card-icon">◎</span><span className="card-number">03</span>
                <h3>Explainable AI</h3><p>Transparent insights using model explainability techniques.</p>
              </article>
            </div>
          </section>

          <section className="process-section" id="how-it-works">
            <div className="eyebrow light-eyebrow">FROM INFORMATION TO UNDERSTANDING</div>
            <h2>Clarity in three simple steps.</h2>
            <p className="process-intro">A thoughtful process. Designed to make complex information more accessible.</p>
            <div className="process-cards">
              <article className="process-card">
                <div className="process-number">01 <span>▣</span></div>
                <h3>Enter Patient Information</h3>
                <p>Provide basic demographic, medical and lifestyle information.</p>
              </article>
              <span className="process-arrow">→</span>
              <article className="process-card">
                <div className="process-number">02 <span>✳</span></div>
                <h3>AI-Powered Analysis</h3>
                <p>Our trained machine learning model processes the submitted patient features.</p>
              </article>
              <span className="process-arrow">→</span>
              <article className="process-card">
                <div className="process-number">03 <span>⌁</span></div>
                <h3>View Prediction</h3>
                <p>Explore the predicted result from the model. It is not a medical diagnosis.</p>
              </article>
            </div>
            <button className="process-button" onClick={openAssessment}>Try the assessment <span>→</span></button>
          </section>

          <section className="technology-section section-wrap" id="technology">
            <div className="eyebrow">PROVEN METHODS. THOUGHTFUL APPLICATION.</div>
            <h2>Powered by Traditional<br />Machine Learning</h2>
            <p className="technology-intro">Established algorithms, brought together for transparent risk exploration.</p>
            <div className="technology-grid">
              <div className="technology-item"><small>STATISTICAL LEARNING</small><b>⌘　Logistic Regression</b></div>
              <div className="technology-item"><small>RULE-BASED LEARNING</small><b>⌘　Decision Tree</b></div>
              <div className="technology-item"><small>ENSEMBLE LEARNING</small><b>⌘　Random Forest</b></div>
              <div className="technology-item"><small>MARGIN-BASED LEARNING</small><b>⌘　Support Vector Machine</b></div>
              <div className="technology-item"><small>GRADIENT BOOSTING</small><b>⌘　XGBoost</b></div>
              <div className="technology-item explainability-item"><small>MODEL INTERPRETABILITY</small><b>✧　SHAP Explainability</b></div>
            </div>
            <p className="tech-note">These are illustrative machine learning methods; the algorithms actually used depend on the trained model.</p>
          </section>

          <section className="closing-cta">
            <div>
              <div className="eyebrow">AWARENESS IS A MEANINGFUL FIRST STEP</div>
              <h2>Take the First Step Towards Better Risk Awareness</h2>
              <p>Explore an intelligent approach to understanding potential stroke risk.</p>
            </div>
            <div className="closing-action">
              <button className="primary-button" onClick={openAssessment}>Start Your Assessment <span>→</span></button>
              <small>For awareness. Not a diagnosis.</small>
            </div>
          </section>
        </main>
      ) : page === "assessment" ? (
  <Assessment
    formData={formData}
    handleChange={handleChange}
    handleSubmit={handleSubmit}
    onHistory={openHistory}
    loading={loading}
    result={result}
    error={error}
    onBack={() => {
      setPage("home");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }}
  />
  ) : page === "history" ? (
  <AssessmentHistory />
) : (
  <Results
    formData={formData}
    result={result}
    explanations={explanations}
    onNewAssessment={openAssessment}
    onHistory={openHistory}
    onBack={() => {
      setPage("assessment");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }}
  />
)}

      <footer className="site-footer">
        <div className="footer-main">
          <div><button className="brand footer-brand" onClick={() => goToSection("home")}><span className="brand-mark">✳</span><span>STROKEGUARD <b>AI</b></span></button><p>Earlier insights. More informed decisions.</p></div>
          <div className="footer-links">
            <button onClick={() => goToSection("about")}>About the Project</button>
            <button onClick={() => goToSection("how-it-works")}>How It Works</button>
            <button onClick={() => goToSection("technology")}>Technology</button>
          </div>
        </div>
        <div className="medical-disclaimer"><b>IMPORTANT MEDICAL DISCLAIMER</b><p>This platform is designed for educational and preliminary screening purposes only. It does not replace professional medical diagnosis or advice.</p></div>
        <div className="footer-bottom"><span>STROKEGUARD AI</span><span>Brain Stroke Risk Prediction System</span></div>
      </footer>
    </div>
  );
}

export default App;
