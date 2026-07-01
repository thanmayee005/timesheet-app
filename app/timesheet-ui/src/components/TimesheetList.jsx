import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/timesheetList.css";
import "../styles/popup.css";

function TimesheetList({
  setSelectedTimesheet,
  refreshList
}) {

  const [timesheets, setTimesheets] = useState([]);
  const [search, setSearch] = useState("");
  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [popupTitle, setPopupTitle] = useState("");
  const [popupMessage, setPopupMessage] = useState("");
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    loadTimesheets();
  }, [refreshList]);

  const loadTimesheets = async () => {
    try {
      const response = await api.get(
        "/Timesheets?$expand=employee,entries($expand=project)"
      );
      setTimesheets(response.data.value || []);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteTimesheet = (id) => {
    setDeleteId(id);
    setShowDeletePopup(true);
  };

  const confirmDelete = async () => {
    try {
      await api.delete(`/Timesheets(${deleteId})`);

      setShowDeletePopup(false);
      setPopupTitle("Success");
      setPopupMessage("Timesheet deleted successfully.");
      setShowPopup(true);

      loadTimesheets();
    } catch (error) {
      console.error(error);
      setPopupTitle("Error");
      setPopupMessage("Unable to delete timesheet.");
      setShowPopup(true);
    }
  };

  const submitTimesheet = async (id) => {
    try {
      await api.post("/submitTimesheet", {
        ID: id
      });

      setPopupTitle("Success");
      setPopupMessage("Timesheet submitted successfully.");
      setShowPopup(true);

      loadTimesheets();
    } catch (error) {
      console.error(error);
      setPopupTitle("Error");
      setPopupMessage("Unable to submit timesheet.");
      setShowPopup(true);
    }
  };

  const editTimesheet = (timesheet, entry) => {

    console.log("========== EDIT CLICKED ==========");
    console.log("Complete Timesheet:", timesheet);
    console.log("Timesheet ID:", timesheet.ID);
    console.log("Complete Entry:", entry);
    console.log("Entry ID:", entry.ID);
    console.log("Employee ID:", timesheet.employee?.ID);
    console.log("Project ID:", entry.project?.ID);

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

      {showDeletePopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h3>Delete Timesheet</h3>

            <p>
              Are you sure you want to delete this timesheet?
            </p>

            <div className="popup-buttons">
              <button
                className="cancel-btn"
                onClick={() => setShowDeletePopup(false)}
              >
                Cancel
              </button>

              <button
                className="delete-btn"
                onClick={confirmDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <div
              className={`popup-icon ${
                popupTitle === "Error"
                  ? "error-icon"
                  : "success-icon"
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
              const employee =
                timesheet.employee?.name?.toLowerCase() || "";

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
                      onClick={() =>
                        editTimesheet(timesheet, entry)
                      }
                    >
                      Edit
                    </button>

                    {timesheet.status === "Draft" && (
                      <button
                        className="action-btn delete-btn"
                        onClick={() =>
                          deleteTimesheet(timesheet.ID)
                        }
                      >
                        Delete
                      </button>
                    )}

                    {timesheet.status === "Draft" && (
                      <button
                        className="action-btn"
                        style={{
                          background: "#2563eb"
                        }}
                        onClick={() =>
                          submitTimesheet(timesheet.ID)
                        }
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
