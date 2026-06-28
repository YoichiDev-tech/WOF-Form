import WasteForm from "./components/WasteForm";

export default function App() {
  return (
    <div className="app-root">
      <div className="form-card">
        <h1 className="form-title">
          Waste Opportunity Submission
        </h1>

        <p className="form-subtitle">
          Provide details about your waste output so we can evaluate potential reuse or resale opportunities.
        </p>

        <WasteForm />
      </div>
    </div>
  );
}