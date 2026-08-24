import { useLocation, useNavigate, Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import RiskBadge from '../components/RiskBadge';

function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const result = location.state?.result;

  // If someone lands on this page directly (no result in state),
  // send them back to the assessment form instead of showing an empty page.
  if (!result) {
    return (
      <div className="container section">
        <div className="card">
          <h2>No Result Found</h2>
          <p>Please complete a health assessment first.</p>
          <button className="btn btn-primary" onClick={() => navigate('/assessment')}>
            Go to Assessment
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container section">
      <div className="page-header">
        <h1>Your Result</h1>
        <p>Here is a summary of your latest health assessment.</p>
      </div>

      <div className="card result-risk-banner">
        <div className="stat-label">Overall Risk Level</div>
        <div style={{ marginTop: 10 }}>
          <RiskBadge risk={result.risk} />
        </div>
      </div>

      <div className="card-grid" style={{ marginTop: 20 }}>
        <StatCard label="BMI" value={result.bmi} />
        <StatCard
          label="Blood Pressure"
          value={`${result.systolic}/${result.diastolic}`}
          unit="mmHg"
        />
        <StatCard label="Glucose" value={result.glucose} unit="mg/dL" />
        <StatCard label="Cholesterol" value={result.cholesterol} unit="mg/dL" />
        <StatCard label="Heart Rate" value={result.heartRate} unit="bpm" />
      </div>

      <div className="card explanation-box" style={{ marginTop: 20 }}>
        <h3 style={{ marginTop: 0 }}>Why did I get this result?</h3>
        <p>Your risk category was influenced by these parameters.</p>

        {result.flags && result.flags.length > 0 ? (
          <ul className="flag-list">
            {result.flags.map((flag) => (
              <li key={flag}>{flag} was above the normal reference range.</li>
            ))}
          </ul>
        ) : (
          <p>All of your values were within the normal reference range.</p>
        )}
      </div>

      <div className="disclaimer">
        <strong>Disclaimer:</strong> This result is generated for educational
        purposes only and does not constitute a medical diagnosis. Please
        consult a healthcare professional for medical advice.
      </div>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <Link to="/history" className="btn btn-outline">
          View History
        </Link>
        <Link to="/dashboard" className="btn btn-primary">
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default Result;
