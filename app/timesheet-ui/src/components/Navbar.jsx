import "./Navbar.css";

function Navbar() {
  return (
    <div className="navbar">
      <div>
        <h2>Timesheet Management System</h2>
        <p>Manage employees, projects and timesheets</p>
      </div>

      <div className="user-info">
        <span>👋 Welcome</span>
      </div>
    </div>
  );
}

export default Navbar;