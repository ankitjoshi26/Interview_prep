import React, { useEffect } from "react";
import { useNavigate } from "react-router";
import { useInterview } from "../hooks/useInterview";
import "../style/reports.scss";

const Reports = () => {
  const { loading, reports = [], getReports } = useInterview();

  useEffect(() => {
    getReports().catch(() => {});
  }, []);
  const navigate = useNavigate();

  return (
    <main className="reports-page">
      <section className="reports-container">
        <div className="reports-header">
          <div>
            <p className="reports-eyebrow">YOUR PROGRESS</p>

            <h1>My Interview Reports</h1>

            <p className="reports-subtitle">
              Review your previous interview preparation reports.
            </p>
          </div>

          <button className="new-interview-btn" onClick={() => navigate("/")}>
            + New Interview
          </button>
        </div>

        {loading ? (
          <div className="reports-state">Loading your reports...</div>
        ) : reports.length === 0 ? (
          <div className="reports-empty">
            <h2>No reports yet</h2>

            <p>
              Your interview reports will appear here after you generate your
              first report.
            </p>

            <button onClick={() => navigate("/")}>
              Create Your First Report
            </button>
          </div>
        ) : (
          <div className="reports-grid">
            {reports.map((report) => (
              <article className="report-card" key={report._id}>
                <div className="report-card-top">
                  <span className="report-tag">Interview Report</span>

                  <span className="report-date">
                    {report.createdAt
                      ? new Date(report.createdAt).toLocaleDateString()
                      : "Date unavailable"}
                  </span>
                </div>

                <h2>
                  {report.jobDescription
                    ? report.jobDescription.slice(0, 90)
                    : "Interview Preparation"}
                </h2>

                <button
                  className="view-report-btn"
                  onClick={() => navigate(`/interview/${report._id}`)}
                >
                  View Report →
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default Reports;
