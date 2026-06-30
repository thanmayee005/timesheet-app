const cds = require("@sap/cds");

module.exports = cds.service.impl(async function () {

    const { Timesheets } = this.entities;

    this.on("submitTimesheet", async (req) => {

        const { ID } = req.data;

        await UPDATE(Timesheets)
            .set({
                status: "Submitted"
            })
            .where({ ID });

        return {
            message: "Timesheet Submitted Successfully"
        };

    });

});