import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import TimesheetForm from "../components/TimesheetForm";
import TimesheetList from "../components/TimesheetList";

function Timesheet() {
  const [selectedTimesheet, setSelectedTimesheet] = useState(null);

  return (
    <MainLayout>
      <TimesheetForm
        selectedTimesheet={selectedTimesheet}
        setSelectedTimesheet={setSelectedTimesheet}
      />

      <TimesheetList
        setSelectedTimesheet={setSelectedTimesheet}
      />
    </MainLayout>
  );
}

export default Timesheet;