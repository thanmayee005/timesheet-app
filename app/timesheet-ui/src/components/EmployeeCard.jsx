import "./EmployeeCard.css";

function EmployeeCard() {
  return (
    <div className="dashboard-card">

      <div className="card-icon">👨‍💼</div>

      <h2>Employees</h2>

      <p>
        Manage employee records, departments and profiles.
      </p>

      <button>View Employees</button>

    </div>
  );
}

export default EmployeeCard;