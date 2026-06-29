import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="app-root">
      <div className="form-card">
        <h1 className="form-title">Waste Opportunity Finder</h1>

        <p className="form-subtitle">
          Discover potential value in your waste output. Start by submitting basic information.
        </p>

        <Link
          to="/form"
          className="form-button"
          style={{ textDecoration: "none", display: "block", textAlign: "center" }}
          >
            Start Submission
        </Link>
      </div>
    </div>
  );
}