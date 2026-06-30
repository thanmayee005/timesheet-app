import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import StatsCard from "../components/StatsCard";
import QuickActions from "../components/QuickActions";
import RecentTimesheets from "../components/RecentTimesheets";
import api from "../services/api";
import "../styles/dashboard.css";

function Home() {
  const [stats, setStats] = useState({
    employees: 0,
    projects: 0,
    draft: 0,
    submitted: 0,
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const [employeesRes, projectsRes, timesheetsRes] = await Promise.all([
        api.get("/Employees"),
        api.get("/Projects"),
        api.get("/Timesheets"),
      ]);

      const employees = employeesRes.data.value || [];
      const projects = projectsRes.data.value || [];
      const timesheets = timesheetsRes.data.value || [];

      const draftCount = timesheets.filter(
        (t) => t.status === "Draft"
      ).length;

      const submittedCount = timesheets.filter(
        (t) => t.status === "Submitted"
      ).length;

      setStats({
        employees: employees.length,
        projects: projects.length,
        draft: draftCount,
        submitted: submittedCount,
      });
    } catch (error) {
      console.error("Error loading dashboard:", error);
    }
  };

  return (
    <MainLayout>
      <div className="dashboard">

        <div className="page-header">
          <h1>Dashboard</h1>
          <p>Welcome to Timesheet Management System</p>
        </div>

        <div className="stats-grid">

          <StatsCard
            title="Employees"
            value={stats.employees}
            color="#2563eb"
          />

          <StatsCard
            title="Projects"
            value={stats.projects}
            color="#16a34a"
          />

          <StatsCard
            title="Draft Timesheets"
            value={stats.draft}
            color="#f59e0b"
          />

          <StatsCard
            title="Submitted"
            value={stats.submitted}
            color="#7c3aed"
          />

        </div>

        <QuickActions />

        <RecentTimesheets />

      </div>
    </MainLayout>
  );
}

export default Home;