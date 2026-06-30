import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";
import "../styles/table.css";

function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    loadProjects();
  }, []);

  async function loadProjects() {
    try {
      const response = await api.get("/Projects");

      console.log("Projects Response:", response.data);

      setProjects(
        (response.data.value || []).sort(
        (a, b) =>
          Number(a.projectId.substring(1)) - Number(b.projectId.substring(1)) 
      )
      );
    } catch (error) {
      console.error("Error:", error);
    }
  }

  return (
    <MainLayout>
      <div className="page-container">

        <h1 className="page-title">
          Projects ({projects.length})
        </h1>

        <div className="table-container">

          <table className="data-table">

            <thead>
              <tr>
                <th>Project ID</th>
                <th>Project Name</th>
                <th>Client</th>
              </tr>
            </thead>

            <tbody>

              {projects.map((project) => (
                <tr key={project.ID}>
                  <td>{project.projectId}</td>
                  <td>{project.projectName}</td>
                  <td>{project.client}</td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>
    </MainLayout>
  );
}

export default Projects;