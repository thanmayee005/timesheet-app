using { timesheet as db } from '../db/schema';

service TimesheetService {

    entity Employees as projection on db.Employee;
    entity Projects as projection on db.Project;
    entity Timesheets as projection on db.Timesheet;
    entity TimesheetEntries as projection on db.TimesheetEntry;
    entity Templates as projection on db.Template;

    action submitTimesheet(ID : UUID) returns String;

}