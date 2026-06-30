import { useNavigate } from "react-router-dom";
import "./QuickActions.css";

function QuickActions() {
  const navigate = useNavigate();

  return (
    <div className="quick-actions">

      <h2>Quick Actions</h2>

      <div className="action-grid">

        <div
          className="action-card"
          onClick={() => navigate("/timesheets")}
        >
          <h3>📝</h3>
          <h4>Create Timesheet</h4>
          <p>Create and manage employee timesheets.</p>
        </div>

        <div
          className="action-card"
          onClick={() => navigate("/employees")}
        >
          <h3>👨‍💼</h3>
          <h4>Employees</h4>
          <p>View all employees in the organization.</p>
        </div>

        <div
          className="action-card"
          onClick={() => navigate("/projects")}
        >
          <h3>📁</h3>
          <h4>Projects</h4>
          <p>Browse available projects.</p>
        </div>

        <div
          className="action-card"
          onClick={() => navigate("/")}
        >
          <h3>📊</h3>
          <h4>Dashboard</h4>
          <p>View live project statistics.</p>
        </div>

      </div>

    </div>
  );
}

export default QuickActions;