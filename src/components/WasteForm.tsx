import { useState } from "react";

export default function WasteForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const data = new FormData(form);

    await fetch("https://formspree.io/f/mqevbyvq", {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" }
    });

    setSubmitted(true);
  };

  return (
    <div className="form-wrapper">
      <form onSubmit={handleSubmit} className="form-grid">
        {/* Waste Type */}
        <div className="form-field">
          <label className="form-label">Waste Type</label>
          <input
            type="text"
            name="wasteType"
            required
            className="form-input"
            placeholder="e.g. Plastic, Metal, Paper"
          />
        </div>

        {/* Quantity per Month */}
        <div className="form-field">
          <label className="form-label">Quantity per Month (kg)</label>
          <input
            type="number"
            name="quantity"
            required
            className="form-input"
            placeholder="e.g. 500"
          />
        </div>

        {/* Frequency */}
        <div className="form-field">
          <label className="form-label">Frequency</label>
          <select
            name="frequency"
            required
            className="form-input"
          >
            <option value="">Select frequency</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>

        {/* Location */}
        <div className="form-field">
          <label className="form-label">Location</label>
          <input
            type="text"
            name="location"
            required
            className="form-input"
            placeholder="City, Country"
          />
        </div>

        {/* Disposal Cost */}
        <div className="form-field">
          <label className="form-label">Current Disposal Cost (optional)</label>
          <input
            type="number"
            name="disposalCost"
            className="form-input"
            placeholder="e.g. 200"
          />
        </div>

        {/* Open to Selling */}
        <div className="form-field">
          <label className="form-label">Open to Selling?</label>
          <select
            name="openToSelling"
            required
            className="form-input"
          >
            <option value="">Select option</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>

        {/* Company Name */}
        <div className="form-field">
          <label className="form-label">Company Name</label>
          <input
            type="text"
            name="companyName"
            required
            className="form-input"
            placeholder="Your company name"
          />
        </div>

        {/* Contact Name */}
        <div className="form-field">
          <label className="form-label">Contact Name</label>
          <input
            type="text"
            name="contactName"
            required
            className="form-input"
            placeholder="Your full name"
          />
        </div>

        {/* Contact Email */}
        <div className="form-field">
          <label className="form-label">Contact Email</label>
          <input
            type="email"
            name="contactEmail"
            required
            className="form-input"
            placeholder="your@email.com"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="form-button"
        >
          Submit
        </button>
      </form>

      {submitted && (
        <p className="form-success">
          Thank you. Your waste information has been submitted.
        </p>
      )}
    </div>
  );
}