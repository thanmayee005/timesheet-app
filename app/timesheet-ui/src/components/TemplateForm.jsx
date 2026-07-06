import { useState } from "react";
import api from "../services/api";

function TemplateForm() {
  const [form, setForm] = useState({
    templateName: "",
    employeeName: "",
    projectName: "",
    task: "",
    hours: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const saveTemplate = async () => {
    if (
      !form.templateName ||
      !form.employeeName ||
      !form.projectName ||
      !form.task ||
      !form.hours
    ) {
      alert("Please fill all fields.");
      return;
    }

    try {
      await api.post("/Templates", form);

      alert("Template saved successfully.");

      setForm({
        templateName: "",
        employeeName: "",
        projectName: "",
        task: "",
        hours: ""
      });
    } catch (error) {
      console.error(error);
      alert("Failed to save template.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Create Template</h2>

      <input
        type="text"
        name="templateName"
        placeholder="Template Name"
        value={form.templateName}
        onChange={handleChange}
      />
      <br />
      <br />

      <input
        type="text"
        name="employeeName"
        placeholder="Employee Name"
        value={form.employeeName}
        onChange={handleChange}
      />
      <br />
      <br />

      <input
        type="text"
        name="projectName"
        placeholder="Project Name"
        value={form.projectName}
        onChange={handleChange}
      />
      <br />
      <br />

      <input
        type="text"
        name="task"
        placeholder="Task"
        value={form.task}
        onChange={handleChange}
      />
      <br />
      <br />

      <input
        type="number"
        name="hours"
        placeholder="Hours"
        value={form.hours}
        onChange={handleChange}
      />
      <br />
      <br />

      <button onClick={saveTemplate}>Save Template</button>
    </div>
  );
}

export default TemplateForm;