namespace timesheet;

using { cuid, managed } from '@sap/cds/common';

entity Employee : cuid, managed {
    empId       : String(20);
    name        : String(100);
    email       : String(100); 
    department  : String(50);
}
 
entity Project : cuid, managed {
    projectId    : String(20);
    projectName  : String(100);
    client       : String(100);
}

entity Timesheet : cuid, managed {
    weekStart    : Date;
    weekEnd      : Date;
    status       : String(20);

    employee     : Association to Employee;
    entries       : Composition of many TimesheetEntry
        on entries.timesheet = $self;
}

entity TimesheetEntry : cuid, managed {
    workDate     : Date;
    hours        : Decimal(4,2);
    task         : String(255);

    project       : Association to Project;
    timesheet     : Association to Timesheet;
}

entity Template : cuid, managed {
    templateName : String(100);
    employeeName : String(100);
    projectName  : String(100);
    task         : String(500);
    hours        : Decimal(4,2);
}