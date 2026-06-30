import { NavLink } from "react-router-dom";
import "../styles/sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">

      <div className="logo">
        <h2>📋 Timesheet</h2>
        <p>Management System</p>
      </div>

      <ul>

        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            🏠 Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/timesheets"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            📝 Timesheets
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/employees"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            👨‍💼 Employees
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/projects"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            📁 Projects
          </NavLink>
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;