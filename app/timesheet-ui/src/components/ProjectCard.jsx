import "./ProjectCard.css";

function ProjectCard() {
  return (
    <div className="dashboard-card">

      <div className="card-icon">📁</div>

      <h2>Projects</h2>

      <p>
        View and manage projects assigned to employees.
      </p>

      <button>View Projects</button>

    </div>
  );
}

export default ProjectCard;