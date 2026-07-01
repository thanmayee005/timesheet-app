import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import TimesheetForm from "../components/TimesheetForm";
import TimesheetList from "../components/TimesheetList";

function Timesheet() {

  const [selectedTimesheet, setSelectedTimesheet] = useState(null);
  const [refreshList, setRefreshList] = useState(false);

  return (
    <MainLayout>

      <TimesheetForm
        selectedTimesheet={selectedTimesheet}
        setSelectedTimesheet={setSelectedTimesheet}
        refreshList={refreshList}
        setRefreshList={setRefreshList}
      />

      <TimesheetList
        setSelectedTimesheet={setSelectedTimesheet}
        refreshList={refreshList}
      />

    </MainLayout>
  );
}

export default Timesheet;
