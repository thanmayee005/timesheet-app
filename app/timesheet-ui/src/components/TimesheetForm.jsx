import { useState, useEffect } from "react";
import api from "../services/api";
import "../styles/timesheetForm.css";

function TimesheetForm() {
  const [employees, setEmployees] = useState([]);
  const [projects, setProjects] = useState([]);

  const [formData, setFormData] = useState({
    employee: "",
    project: "",
    workDate: "",
    hours: "",
    task: ""
  });

  useEffect(() => {
    loadEmployees();
    loadProjects();
  }, []);

  const loadEmployees = async () => {
    try {
      const response = await api.get("/Employees");
      setEmployees(response.data.value || []);
    } catch (error) {
      console.error("Error loading employees:", error);
    }
  };

  const loadProjects = async () => {
    try {
      const response = await api.get("/Projects");
      setProjects(response.data.value || []);
    } catch (error) {
      console.error("Error loading projects:", error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Create Timesheet
      const timesheetResponse = await api.post("/Timesheets", {
        weekStart: formData.workDate,
        weekEnd: formData.workDate,
        status: "Draft",
        employee_ID: formData.employee
      });

      // Create Timesheet Entry
      await api.post("/TimesheetEntries", {
        workDate: formData.workDate,
        hours: parseFloat(formData.hours),
        task: formData.task,
        project_ID: formData.project,
        timesheet_ID: timesheetResponse.data.ID
      });

      alert("Timesheet Saved Successfully!");

      setFormData({
        employee: "",
        project: "",
        workDate: "",
        hours: "",
        task: ""
      });

    } catch (error) {
      console.error("Error:", error);

      if (error.response) {
        console.log(error.response.data);
      }

      alert("Error Saving Timesheet");
    }
  };

  return (
    <div className="timesheet-form-container">
      <h2>Create Timesheet</h2>

      <form onSubmit={handleSubmit} className="timesheet-form">

        <div className="form-group">
          <label>Employee</label>
          <select
            name="employee"
            value={formData.employee}
            onChange={handleChange}
            required
          >
            <option value="">Select Employee</option>

            {employees.map((employee) => (
              <option key={employee.ID} value={employee.ID}>
                {employee.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Project</label>
          <select
            name="project"
            value={formData.project}
            onChange={handleChange}
            required
          >
            <option value="">Select Project</option>

            {projects.map((project) => (
              <option key={project.ID} value={project.ID}>
                {project.projectName}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Work Date</label>
          <input
            type="date"
            name="workDate"
            value={formData.workDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Hours Worked</label>
          <input
            type="number"
            name="hours"
            placeholder="Enter hours"
            value={formData.hours}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Task Description</label>
          <textarea
            name="task"
            rows="4"
            placeholder="Describe the work completed"
            value={formData.task}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="save-btn">
          Save Timesheet
        </button>

      </form>
    </div>
  );
}

export default TimesheetForm;