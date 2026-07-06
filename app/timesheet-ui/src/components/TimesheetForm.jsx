import { useState, useEffect } from "react";
import api from "../services/api";
import "../styles/timesheetForm.css";
import "../styles/popup.css";
function TimesheetForm({
  selectedTimesheet,
  setSelectedTimesheet,
  refreshList,
  setRefreshList
}) {
  const [employees, setEmployees] = useState([]);
  const [projects, setProjects] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [popupTitle, setPopupTitle] = useState("");
  const [popupMessage, setPopupMessage] = useState("");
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
    loadTemplates();
  }, []);
  useEffect(() => {
    if (selectedTimesheet) {
      setFormData({
        employee: selectedTimesheet.employee,
        project: selectedTimesheet.project,
        workDate: selectedTimesheet.workDate
          ? selectedTimesheet.workDate.substring(0, 10)
          : "",
        hours: selectedTimesheet.hours,
        task: selectedTimesheet.task
      });
    }
  }, [selectedTimesheet]);
  const loadEmployees = async () => {
    try {
      const response = await api.get("/Employees");
      setEmployees(response.data.value || []);
    } catch (error) {
      console.error(error);
    }
  };
  const loadProjects = async () => {
    try {
      const response = await api.get("/Projects");
      setProjects(response.data.value || []);
    } catch (error) {
      console.error(error);
    }
  };
  const loadTemplates = async () => {
    try {
      const response = await api.get("/Templates");
      setTemplates(response.data.value || []);
    } catch (error) {
      console.error(error);
    }
  };
  const handleTemplateChange = (e) => {
    const templateId = e.target.value;
    setSelectedTemplate(templateId);
    const template = templates.find(
      (t) => t.ID === templateId
    );
    if (!template) return;
    const employee = employees.find(
      (e) => e.name === template.employeeName
    );
    const project = projects.find(
      (p) => p.projectName === template.projectName
    );
    setFormData({
      employee: employee ? employee.ID : "",
      project: project ? project.ID : "",
      workDate: new Date().toISOString().split("T")[0],
      hours: template.hours,
      task: template.task
    });
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "hours") {
      if (value !== "") {
        const hours = Number(value);
        if (hours < 0) return;
        if (hours > 24) return;
      }
    }
    setFormData({
      ...formData,
      [name]: value
    });
  };
  const saveTemplate = async () => {
    if (
      !formData.employee ||
      !formData.project ||
      !formData.task ||
      !formData.hours
    ) {
      setPopupTitle("Error");
      setPopupMessage("Please complete the form before saving it as a template.");
      setShowPopup(true);
      return;
    }
    try {
      const employee = employees.find(
        (e) => e.ID === formData.employee
      );
      const project = projects.find(
        (p) => p.ID === formData.project
      );
      await api.post("/Templates", {
        templateName: project.projectName + " Template",
        employeeName: employee.name,
        projectName: project.projectName,
        task: formData.task,
        hours: Number(formData.hours)
      });
      setPopupTitle("Success");
      setPopupMessage("Template saved successfully.");
      setShowPopup(true);
      loadTemplates();
    } catch (error) {
      console.error(error);
      setPopupTitle("Error");
      setPopupMessage("Unable to save template.");
      setShowPopup(true);
    }
  };
  const handleSubmit = async (e) => {
  e.preventDefault();
  const hours = Number(formData.hours);
  if (hours <= 0) {
    setPopupTitle("Invalid Hours");
    setPopupMessage("Hours worked must be greater than 0.");
    setShowPopup(true);
    return;
  }
  if (hours > 24) {
    setPopupTitle("Invalid Hours");
    setPopupMessage("Hours worked cannot exceed 24 hours.");
    setShowPopup(true);
    return;
  }
  try {
    if (selectedTimesheet) {
      await api.patch(
        `/Timesheets(${selectedTimesheet.timesheetId})`,
        {
          weekStart: formData.workDate,
          weekEnd: formData.workDate,
          employee_ID: formData.employee
        }
      );
      await api.patch(
        `/TimesheetEntries(${selectedTimesheet.entryId})`,
        {
          workDate: formData.workDate,
          hours: hours,
          task: formData.task,
          project_ID: formData.project
        }
      );
      setPopupTitle("Success");
      setPopupMessage("Timesheet updated successfully!");
      setSelectedTimesheet(null);
    } else {
      const timesheetResponse = await api.post(
        "/Timesheets",
        {
          weekStart: formData.workDate,
          weekEnd: formData.workDate,
          status: "Draft",
          employee_ID: formData.employee
        }
      );
      await api.post(
        "/TimesheetEntries",
        {
          workDate: formData.workDate,
          hours: hours,
          task: formData.task,
          project_ID: formData.project,
          timesheet_ID: timesheetResponse.data.ID
        }
      );
      setPopupTitle("Success");
      setPopupMessage("Timesheet saved successfully!");
    }
    setShowPopup(true);
    setRefreshList(!refreshList);
    setFormData({
      employee: "",
      project: "",
      workDate: "",
      hours: "",
      task: ""
    });
    setSelectedTemplate("");
  } catch (error) {
    console.error("Update Error:", error);
    console.error(error.response);
    setPopupTitle("Error");
    setPopupMessage(
      error.response?.data?.error?.message ||
      "Unable to save the timesheet."
    );
    setShowPopup(true);
  }
};
return (
  <div className="timesheet-form-container">
    {showPopup && (
      <div className="popup-overlay">
        <div className="popup-box">
          <div
            className={`popup-icon ${
              popupTitle === "Error" ? "error-icon" : "success-icon"
            }`}
          >
            {popupTitle === "Error" ? "✖" : "✓"}
          </div>
          <h3>{popupTitle}</h3>
          <p>{popupMessage}</p>
          <button
            className="popup-btn"
            onClick={() => setShowPopup(false)}
          >
            OK
          </button>
        </div>
      </div>
    )}
    <h2>
      {selectedTimesheet
        ? "Update Timesheet"
        : "Create Timesheet"}
    </h2>
    <form
      onSubmit={handleSubmit}
      className="timesheet-form"
    >
      <div className="form-group">
        <label>Template</label>
        <select
          value={selectedTemplate}
          onChange={handleTemplateChange}
        >
          <option value="">
            Select Template
          </option>
          {templates.map((template) => (
            <option
              key={template.ID}
              value={template.ID}
            >
              {template.templateName}
            </option>
          ))}
        </select>
      </div>
      <div className="form-group">
        <label>Employee</label>
        <select
          name="employee"
          value={formData.employee}
          onChange={handleChange}
          required
        >
          <option value="">
            Select Employee
          </option>
          {employees.map((employee) => (
            <option
              key={employee.ID}
              value={employee.ID}
            >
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
          <option value="">
            Select Project
          </option>
          {projects.map((project) => (
            <option
              key={project.ID}
              value={project.ID}
            >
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
          value={formData.hours}
          onChange={handleChange}
          min="1"
          max="24"
          step="0.5"
          required
        />
      </div>
      <div className="form-group">
        <label>Task Description</label>
        <textarea
          name="task"
          rows="4"
          value={formData.task}
          onChange={handleChange}
          placeholder="Describe the work completed"
          required
        />
      </div>
      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap"
        }}
      >
        <button
          type="submit"
          className="save-btn"
        >
          {selectedTimesheet
            ? "Update Timesheet"
            : "Save Timesheet"}
        </button>
        <button
          type="button"
          className="save-btn"
          onClick={saveTemplate}
        >
          Save as Template
        </button>
        {selectedTimesheet && (
          <button
            type="button"
            className="cancel-btn"
            onClick={() => {
              setSelectedTimesheet(null);
              setSelectedTemplate("");
              setFormData({
                employee: "",
                project: "",
                workDate: "",
                hours: "",
                task: ""
              });
            }}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  </div>
);
}
export default TimesheetForm;
