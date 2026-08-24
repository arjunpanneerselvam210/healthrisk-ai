// A small reusable card used to show a single health statistic,
// e.g. "BMI: 23.4"
function StatCard({ label, value, unit }) {
  return (
    <div className="card">
      <div className="stat-label">{label}</div>
      <div className="stat-value">
        {value}
        {unit ? <span style={{ fontSize: '1rem', fontWeight: 400 }}> {unit}</span> : null}
      </div>
    </div>
  );
}

export default StatCard;
