
// import React from "react";
// import "./Results.css";

// function Results({ formData, result, onNewAssessment, onBack }) {
//   const isPositive = Number(result) === 1;

//   const patientDetails = [
//     ["Gender", formData.gender],
//     ["Age", formData.age],
//     ["Hypertension", formData.hypertension === "1" ? "Yes" : formData.hypertension === "0" ? "No" : "—"],
//     ["Heart Disease", formData.heart_disease === "1" ? "Yes" : formData.heart_disease === "0" ? "No" : "—"],
//     ["Ever Married", formData.ever_married],
//     ["Work Type", formData.work_type],
//     ["Residence Type", formData.Residence_type],
//     ["Average Glucose Level", formData.avg_glucose_level],
//     ["BMI", formData.bmi],
//     ["Smoking Status", formData.smoking_status],
//   ];

//   const factors = [
//     "Age",
//     "Average Glucose Level",
//     "BMI",
//     "Hypertension",
//     "Heart Disease",
//     "Smoking Status",
//   ];

//   return (
//     <div className="results-layout">
//       <aside className="results-sidebar">
//         <button className="results-brand" onClick={onBack}>
//           <span className="results-logo">♧</span>
//           <span>STROKEGUARD <b>AI</b></span>
//         </button>

//         <div className="results-sidebar-label">WORKSPACE</div>

//         <nav className="results-nav">
//           <button className="results-nav-active" onClick={onBack}>▦　Dashboard</button>
//           <button onClick={onNewAssessment}>⊞　New Assessment</button>
//           <button onClick={onBack}>◴　Assessment History</button>
//           <button onClick={onBack}>♧　About the Model</button>
//         </nav>

//         <div className="results-promo">
//           <span>✚</span>
//           <h4>AI-powered screening</h4>
//           <p>Thoughtful insights for more informed decisions.</p>
//         </div>
//       </aside>

//       <main className="results-main">
//         <header className="results-topbar">
//           <div className="results-breadcrumb">
//             <button onClick={onBack}>Home</button>
//             <span>/</span>
//             <strong>Assessment / Prediction Results</strong>
//           </div>
//           <div className="results-profile">SG</div>
//         </header>

//         <section className="results-heading">
//           <h1>Stroke Risk Prediction</h1>
//           <p>Machine learning assessment results and patient insights.</p>
//         </section>

//         <div className="results-grid">
//           <section className="result-card prediction-card">
//             <div className="result-card-heading">
//               <h2>AI Prediction Result</h2>
//               <span className="pending-tag">MODEL OUTPUT RECEIVED</span>
//             </div>

//             <div className="prediction-content">
//               <div className="prediction-score">
//                 <span className="score-label">Predicted Stroke Class</span>
//                 <div className={`score-circle ${isPositive ? "score-positive" : "score-negative"}`}>
//                   <strong>{isPositive ? "YES" : "NO"}</strong>
//                   <small>MODEL OUTPUT</small>
//                 </div>
//                 <span className="score-status">
//                   {isPositive ? "Positive class" : "Negative class"}
//                 </span>
//               </div>

//               <div className="prediction-summary">
//                 <div className="summary-brain">
//                   <img src="/brain.png" alt="Brain illustration" />
//                 </div>

//                 <span className="summary-label">RISK CATEGORY</span>
//                 <h3>
//                   {isPositive
//                     ? "Potential risk indicator detected"
//                     : "No risk indicator detected by this model"}
//                 </h3>

//                 <div className="summary-divider" />

//                 <div className="summary-stats">
//                   <div>
//                     <small>Model Output</small>
//                     <strong>{Number(result)}</strong>
//                   </div>
//                   <div>
//                     <small>Assessment Status</small>
//                     <strong>Completed</strong>
//                   </div>
//                 </div>

//                 <p>
//                   This result is returned by your trained machine learning model.
//                 </p>
//               </div>
//             </div>

//             <p className="prediction-footnote">
//               Prediction generated using the trained machine learning model.
//             </p>
//           </section>

//           <section className="result-card patient-card">
//             <h2>Patient Profile Summary</h2>
//             <p className="patient-subtitle">Submitted health indicators</p>

//             <div className="patient-details-grid">
//               {patientDetails.map(([label, value]) => (
//                 <div className="patient-detail" key={label}>
//                   <span>{label}</span>
//                   <strong>{value || "—"}</strong>
//                 </div>
//               ))}
//             </div>
//           </section>

//           <section className="result-card factors-card">
//             <h2>Important Risk Factors</h2>
//             <p className="factors-subtitle">
//               Input indicators submitted for model prediction
//             </p>

//             <div className="factor-list">
//               {factors.map((factor) => (
//                 <div className="factor-row" key={factor}>
//                   <span>{factor}</span>
//                   <div className="factor-track">
//                     <div className="factor-track-fill" />
//                   </div>
//                   <strong>—</strong>
//                 </div>
//               ))}
//             </div>

//             <small className="factor-note">
//               Individual feature contributions are not provided by the current API.
//             </small>
//           </section>

//           <section className="result-card understanding-card">
//             <h2>Understanding Your Prediction</h2>
//             <p>
//               Your model returned a {isPositive ? "positive" : "negative"} stroke
//               prediction class based on the submitted patient information.
//             </p>

//             <h4>Model interpretation</h4>

//             <div className="understanding-highlight">
//               <span>✧</span>
//               {isPositive
//                 ? "The model identified a potential risk indicator."
//                 : "The model did not identify a risk indicator in this prediction."}
//             </div>

//             <div className="understanding-note">
//               ⓘ Feature contributions are not available from the current prediction API.
//             </div>
//           </section>
//         </div>

//         <div className="results-actions">
//           <button className="back-assessment-button" onClick={onBack}>
//             ← Back to Assessment
//           </button>

//           <button className="new-assessment-button" onClick={onNewAssessment}>
//             New Assessment <span>→</span>
//           </button>
//         </div>

//         <div className="results-disclaimer">
//           ⓘ This result is an ML-based screening estimate and is not a medical
//           diagnosis. Please consult a qualified healthcare professional.
//         </div>
//       </main>
//     </div>
//   );
// }

// export default Results;



import React, { useState } from "react";
import "./Results.css";

function Results({ formData, result, explanations=[], onNewAssessment, onBack ,}) {
  const isPositive = Number(result) === 1;

  const [report, setReport] = useState("");
  const [reportLoading, setReportLoading] = useState(false);
  const [reportError, setReportError] = useState("");

  const generateReport = async () => {
  setReportLoading(true);
  setReportError("");
  setReport("");

  const controller = new AbortController();

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 45000);

  try {
    const response = await fetch(
      "http://127.0.0.1:5000/generate-report",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prediction: Number(result),
          formData: formData,
        }),
        signal: controller.signal,
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to generate report.");
    }

    setReport(data.report);

  } catch (error) {
    if (error.name === "AbortError") {
      setReportError("Request timed out. Please try again.");
    } else {
      setReportError(
        error.message === "Failed to fetch"
          ? "Cannot connect to backend. Please check Flask."
          : error.message
      );
    }
  } finally {
    clearTimeout(timeoutId);
    setReportLoading(false);
  }
};
  const downloadReport = () => {
    window.print();
  };

  const patientDetails = [
    ["Gender", formData.gender],
    ["Age", formData.age],
    [
      "Hypertension",
      formData.hypertension === "1"
        ? "Yes"
        : formData.hypertension === "0"
        ? "No"
        : "—",
    ],
    [
      "Heart Disease",
      formData.heart_disease === "1"
        ? "Yes"
        : formData.heart_disease === "0"
        ? "No"
        : "—",
    ],
    ["Ever Married", formData.ever_married],
    ["Work Type", formData.work_type],
    ["Residence Type", formData.Residence_type],
    ["Average Glucose Level", formData.avg_glucose_level],
    ["BMI", formData.bmi],
    ["Smoking Status", formData.smoking_status],
  ];

  const featureLabels = {
  age: "Age",
  avg_glucose_level: "Average Glucose Level",
  bmi: "BMI",
  gender: "Gender",
  hypertension: "Hypertension",
  heart_disease: "Heart Disease",
  ever_married: "Ever Married",
  work_type: "Work Type",
  Residence_type: "Residence Type",
  smoking_status: "Smoking Status",
};

const displayFactors = explanations.map((item) => ({
  label: featureLabels[item.feature] || item.feature,
  contribution: Number(item.contribution),
}));

const maxContribution = Math.max(
  ...displayFactors.map((item) => Math.abs(item.contribution)),
  0.0001
);

  return (
    <div className="results-layout">
      <aside className="results-sidebar">
        <button className="results-brand" onClick={onBack}>
          <span className="results-logo">♧</span>
          <span>
            STROKEGUARD <b>AI</b>
          </span>
        </button>

        <div className="results-sidebar-label">WORKSPACE</div>

        <nav className="results-nav">
          <button className="results-nav-active" onClick={onBack}>
            ▦　Dashboard
          </button>
          <button onClick={onNewAssessment}>⊞　New Assessment</button>
          <button onClick={onBack}>◴　Assessment History</button>
          <button onClick={onBack}>♧　About the Model</button>
        </nav>

        <div className="results-promo">
          <span>✚</span>
          <h4>AI-powered screening</h4>
          <p>Thoughtful insights for more informed decisions.</p>
        </div>
      </aside>

      <main className="results-main">
        <header className="results-topbar">
          <div className="results-breadcrumb">
            <button onClick={onBack}>Home</button>
            <span>/</span>
            <strong>Assessment / Prediction Results</strong>
          </div>
          <div className="results-profile">SG</div>
        </header>

        <section className="results-heading">
          <h1>Stroke Risk Prediction</h1>
          <p>Machine learning assessment results and patient insights.</p>
        </section>

        <div className="results-grid">
          <section className="result-card prediction-card">
            <div className="result-card-heading">
              <h2>AI Prediction Result</h2>
              <span className="pending-tag">MODEL OUTPUT RECEIVED</span>
            </div>

            <div className="prediction-content">
              <div className="prediction-score">
                <span className="score-label">Predicted Stroke Class</span>
                <div
                  className={`score-circle ${
                    isPositive ? "score-positive" : "score-negative"
                  }`}
                >
                  <strong>{isPositive ? "YES" : "NO"}</strong>
                  <small>MODEL OUTPUT</small>
                </div>
                <span className="score-status">
                  {isPositive ? "Positive class" : "Negative class"}
                </span>
              </div>

              <div className="prediction-summary">
                <div className="summary-brain">
                  <img src="/brain.png" alt="Brain illustration" />
                </div>

                <span className="summary-label">MODEL OUTPUT</span>
                <h3>
                  {isPositive
                    ? "Potential risk indicator detected"
                    : "No risk indicator detected by this model"}
                </h3>

                <div className="summary-divider" />

                <div className="summary-stats">
                  <div>
                    <small>Model Output</small>
                    <strong>{Number(result)}</strong>
                  </div>
                  <div>
                    <small>Assessment Status</small>
                    <strong>Completed</strong>
                  </div>
                </div>

                <p>
                  This result is returned by your trained machine learning
                  model.
                </p>
              </div>
            </div>

            <p className="prediction-footnote">
              Prediction generated using the trained machine learning model.
            </p>
          </section>

          <section className="result-card patient-card">
            <h2>Patient Profile Summary</h2>
            <p className="patient-subtitle">Submitted health indicators</p>

            <div className="patient-details-grid">
              {patientDetails.map(([label, value]) => (
                <div className="patient-detail" key={label}>
                  <span>{label}</span>
                  <strong>{value || "—"}</strong>
                </div>
              ))}
            </div>
          </section>

          <section className="result-card factors-card">
            <h2>Important Risk Factors</h2>
            <p className="factors-subtitle">
              Input indicators submitted for model prediction
            </p>

            <div className="factor-list">
  {displayFactors.length > 0 ? (
    displayFactors.map((factor) => {
      const barWidth =
        (Math.abs(factor.contribution) / maxContribution) * 100;

      return (
        <div className="factor-row" key={factor.label}>
          <span>{factor.label}</span>

          <div className="factor-track">
            <div
              className="factor-track-fill"
              style={{
                width: `${barWidth}%`,
                background:
                  factor.contribution >= 0 ? "#108181" : "#D18A45",
                borderRadius: "20px",
                transition: "width 0.5s ease",
              }}
            />
          </div>

          <strong>
            {factor.contribution > 0 ? "+" : ""}
            {factor.contribution.toFixed(4)}
          </strong>
        </div>
      );
    })
  ) : (
    <p>No individual contributions available.</p>
  )}
</div>

<small className="factor-note">
  Positive values move the model toward stroke class 1, while negative
  values move it toward class 0. These are model explanations, not
  medical risk measurements.
</small>
          </section>

          <section className="result-card understanding-card">
            <h2>Understanding Your Prediction</h2>
            <p>
              Your model returned a {isPositive ? "positive" : "negative"}{" "}
              stroke prediction class based on the submitted patient
              information.
            </p>

            <h4>Model interpretation</h4>

            <div className="understanding-highlight">
              <span>✧</span>
              {isPositive
                ? "The model identified a potential risk indicator."
                : "The model did not identify a risk indicator in this prediction."}
            </div>

            <div className="understanding-note">
  ⓘ These contributions explain the model's prediction and do not
  establish medical causes.
</div>
          </section>
        </div>

        {/* AI GENERATED REPORT SECTION */}

        <section className="result-card ai-report-card">
          <div className="ai-report-heading">
            <div>
              <span className="summary-label">INTELLIGENT REPORT</span>
              <h2>AI-Generated Assessment Summary</h2>
              <p>
                Generate a readable summary based on your model result and
                submitted assessment information.
              </p>
            </div>

            <div className="ai-report-icon">✧</div>
          </div>

          {!report && (
            <button
              className="generate-report-button"
              onClick={generateReport}
              disabled={reportLoading}
            >
              {reportLoading ? (
                <>
                  <span className="report-spinner"></span>
                  Generating Report...
                </>
              ) : (
                <>✧ Generate AI Summary</>
              )}
            </button>
          )}

          {reportError && (
            <div className="report-error">
              {reportError}
            </div>
          )}

          {report && (
            <div className="generated-report">
              <div className="generated-report-top">
                <h3>Assessment Report</h3>
                <span>AI GENERATED</span>
              </div>

              <div className="generated-report-content">
                {report}
              </div>

              <div className="report-actions">
                <button
                  className="download-report-button"
                  onClick={downloadReport}
                >
                  ↓ Download Report / Save as PDF
                </button>

                <button
                  className="regenerate-report-button"
                  onClick={generateReport}
                  disabled={reportLoading}
                >
                  {reportLoading ? "Generating..." : "Regenerate"}
                </button>
              </div>
            </div>
          )}

          <div className="report-disclaimer">
            ⓘ AI-generated information is for educational purposes only and
            does not constitute a medical diagnosis.
          </div>
        </section>

        <div className="results-actions">
          <button className="back-assessment-button" onClick={onBack}>
            ← Back to Assessment
          </button>

          <button
            className="new-assessment-button"
            onClick={onNewAssessment}
          >
            New Assessment <span>→</span>
          </button>
        </div>

        <div className="results-disclaimer">
          ⓘ This result is an ML-based screening estimate and is not a medical
          diagnosis. Please consult a qualified healthcare professional.
        </div>
      </main>
    </div>
  );
}

export default Results;