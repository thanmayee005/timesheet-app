import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";
import "../styles/table.css";

function Employees() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    loadEmployees();
  }, []);

  async function loadEmployees() {
    try {
      const response = await api.get("/Employees");

      console.log("Employees Response:", response.data);

      setEmployees(
        (response.data.value || []).sort(
          (a, b) =>
            Number(a.empId.substring(1)) - Number(b.empId.substring(1)) 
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
          Employees ({employees.length})
        </h1>

        <div className="table-container">

          <table className="data-table">

            <thead>
              <tr>
                <th>Employee ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
              </tr>
            </thead>

            <tbody>

              {employees.map((emp) => (
                <tr key={emp.ID}>
                  <td>{emp.empId}</td>
                  <td>{emp.name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.department}</td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>
    </MainLayout>
  );
}

export default Employees;