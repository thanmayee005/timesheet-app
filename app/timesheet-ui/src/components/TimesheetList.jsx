import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/timesheetList.css";

function TimesheetList({ setSelectedTimesheet }) {
  const [timesheets, setTimesheets] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadTimesheets();
  }, []);

  const loadTimesheets = async () => {
    try {
      const response = await api.get(
        "/Timesheets?$expand=employee,entries($expand=project)"
      );

      setTimesheets(response.data.value || []);
    } catch (error) {
      console.error("Error loading timesheets:", error);
    }
  };

  const deleteTimesheet = async (id) => {
    if (!window.confirm("Are you sure you want to delete this timesheet?"))
      return;

    try {
      await api.delete(`/Timesheets(${id})`);
      alert("Timesheet deleted successfully!");
      loadTimesheets();
    } catch (error) {
      console.error(error);
      alert("Error deleting timesheet");
    }
  };

  const submitTimesheet = async (id) => {
    try {
      await api.post("/submitTimesheet", {
        ID: id
      });

      alert("Timesheet Submitted Successfully!");

      loadTimesheets();
    } catch (error) {
      console.error(error);
      alert("Error submitting timesheet");
    }
  };

  const editTimesheet = (timesheet, entry) => {
    setSelectedTimesheet({
      timesheetId: timesheet.ID,
      entryId: entry.ID,
      employee: timesheet.employee?.ID,
      project: entry.project?.ID,
      workDate: entry.workDate,
      hours: entry.hours,
      task: entry.task,
      status: timesheet.status
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div className="timesheet-list">

      <h2>Saved Timesheets</h2>

      <div className="search-container">
        <input
          type="text"
          placeholder="🔍 Search Employee / Project / Task..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      <table>
        <thead>
          <tr>
            <th>Employee</th>
            <th>Project</th>
            <th>Date</th>
            <th>Hours</th>
            <th>Task</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {timesheets
            .filter((timesheet) => {
              const employee = timesheet.employee?.name?.toLowerCase() || "";

              const project = timesheet.entries
                .map((entry) => entry.project?.projectName || "")
                .join(" ")
                .toLowerCase();

              const task = timesheet.entries
                .map((entry) => entry.task || "")
                .join(" ")
                .toLowerCase();

              const searchText = search.toLowerCase();

              return (
                employee.includes(searchText) ||
                project.includes(searchText) ||
                task.includes(searchText)
              );
            })
            .map((timesheet) =>
              timesheet.entries.map((entry) => (
                <tr key={entry.ID}>
                  <td>{timesheet.employee?.name}</td>
                  <td>{entry.project?.projectName}</td>
                  <td>{entry.workDate}</td>
                  <td>{entry.hours}</td>
                  <td>{entry.task}</td>
                  <td>{timesheet.status}</td>

                  <td>
                    <button
                      className="action-btn edit-btn"
                      onClick={() => editTimesheet(timesheet, entry)}
                    >
                      Edit
                    </button>

                    <button
                      className="action-btn delete-btn"
                      onClick={() => deleteTimesheet(timesheet.ID)}
                    >
                      Delete
                    </button>

                    {timesheet.status === "Draft" && (
                      <button
                        className="action-btn"
                        style={{ background: "#2563eb" }}
                        onClick={() => submitTimesheet(timesheet.ID)}
                      >
                        Submit
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
        </tbody>
      </table>

    </div>
  );
}

export default TimesheetList;