import "./StatsCard.css";

function StatsCard({ title, value, color }) {
  return (
    <div className="stats-card">
      <div
        className="stats-top"
        style={{ backgroundColor: color }}
      ></div>

      <div className="stats-body">
        <h2>{value}</h2>
        <p>{title}</p>
      </div>
    </div>
  );
}

export default StatsCard;