import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Timesheet from "./pages/Timesheet";
import Employees from "./pages/Employees";
import Projects from "./pages/Projects";
import TemplateForm from "./components/TemplateForm";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/timesheets" element={<Timesheet />} />
      <Route path="/employees" element={<Employees />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/template" element={<TemplateForm />} />
    </Routes>
  );
}

export default App;