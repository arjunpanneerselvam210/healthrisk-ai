// Shows the risk level (LOW / MODERATE / HIGH) as a colored badge.
// The CSS classes badge-LOW, badge-MODERATE, badge-HIGH are defined in index.css.
function RiskBadge({ risk }) {
  return <span className={`badge badge-${risk}`}>{risk}</span>;
}

export default RiskBadge;
