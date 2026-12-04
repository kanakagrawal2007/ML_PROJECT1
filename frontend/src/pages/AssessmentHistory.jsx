import "./AssessmentHistory.css";
import React, { useEffect, useState } from "react";

function AssessmentHistory() {
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await fetch(
          "https://strokeguard-c44b.onrender.com/assessment-history"
        );

        if (!response.ok) {
          throw new Error("Unable to fetch assessment history");
        }

        const data = await response.json();
        setAssessments(data.assessments || []);
      } catch (err) {
        setError("Something went wrong while loading history.");
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  if (loading) return <p>Loading assessment history...</p>;

  if (error) return <p>{error}</p>;


return (
  <div className="history-page">
    <div className="history-header">
      <h2>Assessment History</h2>
      <p>View and track your previous stroke risk assessments.</p>
    </div>

    {assessments.length === 0 ? (
      <div className="history-empty">
        No assessment records found.
      </div>
    ) : (
      <div className="history-list">
        {assessments.map((item) => (
          <div className="history-card" key={item.id}>
            <h3 className={item.prediction === 1 ? "risk-high" : "risk-low"}>
              {item.prediction === 1
                ? "High Stroke Risk"
                : "Low Stroke Risk"}
            </h3>

            <p>
              <strong>Assessment ID:</strong> #{item.id}
            </p>

            <p>
              <strong>Date:</strong>{" "}
              {new Date(item.created_at).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    )}
  </div>
);

}

export default AssessmentHistory;
