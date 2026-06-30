import "./TimesheetCard.css";

function TimesheetCard() {
  return (
    <div className="dashboard-card">

      <div className="card-icon">⏰</div>

      <h2>Timesheets</h2>

      <p>
        Create, edit and submit weekly timesheets.
      </p>

      <button>Open Timesheets</button>

    </div>
  );
}

export default TimesheetCard;