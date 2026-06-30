import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Timesheet from "./pages/Timesheet";
import Employees from "./pages/Employees";
import Projects from "./pages/Projects";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/timesheets" element={<Timesheet />} />
      <Route path="/employees" element={<Employees />} />
      <Route path="/projects" element={<Projects />} />
    </Routes>
  );
}

export default App;