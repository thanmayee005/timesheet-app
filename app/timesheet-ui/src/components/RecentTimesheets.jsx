import { useEffect, useState } from "react";
import api from "../services/api";
import "./RecentTimesheets.css";

function RecentTimesheets() {

  const [timesheets, setTimesheets] = useState([]);

  useEffect(() => {
    loadRecentTimesheets();
  }, []);

  async function loadRecentTimesheets() {
    try {
      const response = await api.get(
        "/Timesheets?$expand=employee,entries($expand=project)"
      );

      setTimesheets(response.data.value || []);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="recent-table">

      <h2>Recent Timesheets</h2>

      <table>

        <thead>

          <tr>
            <th>Employee</th>
            <th>Project</th>
            <th>Date</th>
            <th>Hours</th>
            <th>Status</th>
          </tr>

        </thead>

        <tbody>

          {timesheets.length === 0 ? (

            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No Timesheets Found
              </td>
            </tr>

          ) : (

            timesheets.slice(0, 5).map((timesheet) =>
              timesheet.entries.map((entry) => (
                <tr key={entry.ID}>

                  <td>{timesheet.employee?.name}</td>

                  <td>{entry.project?.projectName}</td>

                  <td>{entry.workDate}</td>

                  <td>{entry.hours}</td>

                  <td>
                    <span
                      className={
                        timesheet.status === "Submitted"
                          ? "status submitted"
                          : "status draft"
                      }
                    >
                      {timesheet.status}
                    </span>
                  </td>

                </tr>
              ))
            )

          )}

        </tbody>

      </table>

    </div>
  );
}

export default RecentTimesheets;