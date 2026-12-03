
import React, { useState } from "react";
import "./Assessment.css";

function Assessment({
  formData,
  handleChange,
  handleSubmit,
  loading,
  result,
  error,
  onBack,
}) {
  const [activeMenu, setActiveMenu] = useState("New Assessment");
  const [notice, setNotice] = useState("");

  const selectOption = (name, value) => {
    handleChange({
      target: { name, value },
    });
  };

  const resetForm = () => {
    const fields = [
      "gender", "age", "hypertension", "heart_disease",
      "ever_married", "work_type", "Residence_type",
      "avg_glucose_level", "bmi", "smoking_status"
    ];

    fields.forEach((name) => selectOption(name, ""));
    setNotice("");
  };
  const validateAndSubmit = (e) => {
  e.preventDefault();

  const requiredFields = [
    "hypertension",
    "heart_disease",
    "ever_married",
    "Residence_type",
  ];

  const missingFields = requiredFields.some(
    (field) => formData[field] === ""
  );

  if (missingFields) {
    setNotice("Please complete all assessment fields.");
    return;
  }

  setNotice("");
  handleSubmit(e);
};
  const menuClick = (item) => {
    setActiveMenu(item);

    if (item === "Dashboard") {
      onBack();
    } else if (item === "New Assessment") {
  resetForm();
  window.scrollTo({ top: 0, behavior: "smooth" });
  setNotice("");
    } else {
      setNotice(
        item === "Assessment History"
          ? "Your assessment history will be available here."
          : "Model information will be available here."
      );
    }
  };

  return (
    <div className="assessment-layout">

      {/* SIDEBAR */}
      <aside className="assessment-sidebar">
        <button className="assessment-logo" onClick={onBack}>
          <span className="logo-symbol">♧</span>
          <span>STROKEGUARD <b>AI</b></span>
        </button>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="assessment-navigation">
          {[
            ["▦", "Dashboard"],
            ["⊞", "New Assessment"],
            ["◴", "Assessment History"],
            ["♧", "About the Model"],
          ].map(([icon, item]) => (
            <button
              key={item}
              className={`assessment-nav-item ${
                activeMenu === item ? "active" : ""
              }`}
              onClick={() => menuClick(item)}
            >
              <span>{icon}</span>
              {item}
            </button>
          ))}
        </nav>

        <div className="sidebar-promo">
          <div className="promo-icon">✚</div>
          <h4>AI-powered screening</h4>
          <p>Thoughtful insights for more informed decisions.</p>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="assessment-main">

        <header className="assessment-topbar">
          <div className="assessment-breadcrumb">
            <button onClick={onBack}>Home</button>
            <span>/</span>
            <strong>New Assessment</strong>
          </div>

          <div className="topbar-actions">
            <button
              className="notification-button"
              onClick={() => setNotice("You have no new notifications.")}
              aria-label="Notifications"
            >
              ♧
            </button>
            <div className="profile-avatar">SG</div>
          </div>
        </header>

        <section className="assessment-title">
          <h1>Patient Risk Assessment</h1>
          <p>
            Enter patient information to generate an ML-based stroke risk estimate.
          </p>
        </section>

        {notice && (
          <div className="assessment-notice">
            {notice}
            <button onClick={() => setNotice("")}>×</button>
          </div>
        )}

        <div className="assessment-content">

          {/* FORM CARD */}
          <section className="assessment-form-card">

            <form onSubmit={validateAndSubmit}>

              {/* PERSONAL INFORMATION */}
              <div className="assessment-section">
                <div className="assessment-section-heading">
                  <div className="section-heading-left">
                    <span className="section-icon">♙</span>
                    <h3>Personal Information</h3>
                  </div>
                  <span className="section-count">01 / 04</span>
                </div>

                <div className="assessment-fields two-columns">
                  <label>
                    Gender
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </label>

                  <label>
                    Age
                    <div className="input-with-unit">
                      <input
                        type="number"
                        name="age"
                        min="0"
                        max="120"
                        value={formData.age}
                        onChange={handleChange}
                        placeholder="Enter age"
                        required
                      />
                      <span>years</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* MEDICAL HISTORY */}
              <div className="assessment-section">
                <div className="assessment-section-heading">
                  <div className="section-heading-left">
                    <span className="section-icon">♡</span>
                    <h3>Medical History</h3>
                  </div>
                  <span className="section-count">02 / 04</span>
                </div>

                <div className="assessment-fields three-columns">
                  {[
                    ["Hypertension", "hypertension"],
                    ["Heart Disease", "heart_disease"],
                    ["Ever Married", "ever_married"],
                  ].map(([label, name]) => (
                    <div className="assessment-control" key={name}>
                      <label>{label}</label>
                      <div className="segmented-options">
                        <button
                          type="button"
                          className={formData[name] === (name === "ever_married" ? "Yes" : "1") ? "selected" : ""}
                          onClick={() => selectOption(name, name === "ever_married" ? "Yes" : "1")}
                        >
                          Yes
                        </button>
                        <button
                          type="button"
                          className={formData[name] === (name === "ever_married" ? "No" : "0") ? "selected" : ""}
                          onClick={() => selectOption(name, name === "ever_married" ? "No" : "0")}
                        >
                          No
                        </button>
                      </div>
                      <input
                        className="validation-input"
                        tabIndex="-1"
                        value={formData[name]}
                        required
                        onChange={() => {}}
                        aria-label={label}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* LIFESTYLE */}
              <div className="assessment-section">
                <div className="assessment-section-heading">
                  <div className="section-heading-left">
                    <span className="section-icon">♧</span>
                    <h3>Lifestyle & Demographics</h3>
                  </div>
                  <span className="section-count">03 / 04</span>
                </div>

                <div className="assessment-fields three-columns">
                  <label>
                    Work Type
                    <select
                      name="work_type"
                      value={formData.work_type}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select work type</option>
                      <option value="Private">Private</option>
                      <option value="Self-employed">Self-employed</option>
                      <option value="Govt_job">Government job</option>
                      <option value="Children">Children</option>
                      <option value="Never_worked">Never worked</option>
                    </select>
                  </label>

                  <div className="assessment-control">
                    <label>Residence Type</label>
                    <div className="segmented-options">
                      <button
                        type="button"
                        className={formData.Residence_type === "Urban" ? "selected" : ""}
                        onClick={() => selectOption("Residence_type", "Urban")}
                      >
                        Urban
                      </button>
                      <button
                        type="button"
                        className={formData.Residence_type === "Rural" ? "selected" : ""}
                        onClick={() => selectOption("Residence_type", "Rural")}
                      >
                        Rural
                      </button>
                    </div>
                    <input
                      className="validation-input"
                      tabIndex="-1"
                      value={formData.Residence_type}
                      required
                      onChange={() => {}}
                      aria-label="Residence Type"
                    />
                  </div>

                  <label>
                    Smoking Status
                    <select
                      name="smoking_status"
                      value={formData.smoking_status}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select smoking status</option>
                      <option value="formerly smoked">Formerly smoked</option>
                      <option value="never smoked">Never smoked</option>
                      <option value="smokes">Smokes</option>
                      <option value="Unknown">Unknown</option>
                    </select>
                  </label>
                </div>
              </div>

              {/* CLINICAL MEASUREMENTS */}
              <div className="assessment-section last-section">
                <div className="assessment-section-heading">
                  <div className="section-heading-left">
                    <span className="section-icon">⌁</span>
                    <h3>Clinical Measurements</h3>
                  </div>
                  <span className="section-count">04 / 04</span>
                </div>

                <div className="assessment-fields two-columns">
                  <label>
                    Average Glucose Level
                    <div className="input-with-unit">
                      <input
                        type="number"
                        name="avg_glucose_level"
                        step="0.01"
                        min="0"
                        value={formData.avg_glucose_level}
                        onChange={handleChange}
                        placeholder="Enter glucose level"
                        required
                      />
                      <span>mg/dL</span>
                    </div>
                  </label>

                  <label>
                    BMI
                    <div className="input-with-unit">
                      <input
                        type="number"
                        name="bmi"
                        step="0.1"
                        min="0"
                        value={formData.bmi}
                        onChange={handleChange}
                        placeholder="Enter BMI"
                        required
                      />
                      <span>kg/m²</span>
                    </div>
                  </label>
                </div>
              </div>

              <div className="assessment-form-actions">
                <button
                  type="button"
                  className="reset-assessment-button"
                  onClick={resetForm}
                >
                  ↶ &nbsp; Reset Form
                </button>

                <button
                  type="submit"
                  className="analyze-assessment-button"
                  disabled={loading}
                >
                  {loading ? "Analyzing..." : "Analyze Stroke Risk"}
                  <span>→</span>
                </button>
              </div>

              {error && (
                <div className="assessment-error" role="alert">
                  {error}
                </div>
              )}

              {result !== null && (
                <div className={`assessment-result ${result === 1 ? "positive" : "negative"}`}>
                  <strong>MODEL PREDICTION</strong>
                  <h3>
                    {result === 1
                      ? "Potential risk indicator detected"
                      : "No risk indicator detected by this model"}
                  </h3>
                  <p>
                    This is a preliminary model output, not a medical diagnosis.
                    Please consult a qualified healthcare professional for medical advice.
                  </p>
                </div>
              )}

            </form>
          </section>

          {/* RIGHT INFORMATION PANEL */}
          <aside className="assessment-right-panel">

            <div className="brain-information-card">
              <div className="assessment-brain-image-wrap">
                <img
                  src="/brain.png"
                  alt="Human brain medical illustration"
                  className="assessment-brain-image"
                />
              </div>

              <span className="information-eyebrow">
                INFORMED BY PATIENT DATA
              </span>

              <h2>Why this information matters.</h2>

              <p>
                Demographic, medical and lifestyle factors are analyzed together
                by the machine learning model to estimate potential stroke risk.
              </p>

              <ul>
                <li>✓ &nbsp; 10 input features</li>
                <li>✓ &nbsp; ML-powered analysis</li>
                <li>✓ &nbsp; Model-based prediction</li>
              </ul>
            </div>

            <div className="screening-note-card">
              <h4><span>ⓘ</span> A screening aid, not a diagnosis</h4>
              <p>
                For educational and preliminary screening purposes only.
                Always seek professional medical advice.
              </p>
              <small>Prediction is based on the trained model output.</small>
            </div>

          </aside>
        </div>
      </main>
    </div>
  );
}

export default Assessment;
