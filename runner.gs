function sendAutomatedEmail() {
    var data = readSheetData();
    const props = PropertiesService.getScriptProperties();
    const lastRun = props.getProperty('LAST_RUN_TIMESTAMP');
    const emails = JSON.parse(props.getProperty('recipientList'));


    const startTime = lastRun ? new Date(lastRun) : new Date(0);
    const now = new Date();

    var newData = []; // Any new data from the previous interval
    data.forEach(function (row) {
        var date = new Date(row['Timestamp']);
        if (date >= startTime) {
            newData.push(row);
        }
    });

    var html = writeSheetDataToHTML(newData)


    const subjectLine = `${startTime.getDate()} - ${now.getDate()} New Member Updates`

    if (newData.length > 0) {
        sendEmails(emails, subjectLine, html)
        Logger.log("Email sent with " + newData.length + " new entries.");
    } else {
        Logger.log("No new updates found for this week.");
    }
    props.setProperty('LAST_RUN_TIMESTAMP', now.toISOString());
}

function sendEmails(emails, subject, html) {
    emails.forEach((email => {
        MailApp.sendEmail(email, subject, '', {
            htmlBody: html
        });
    }))

}


function readSheetData() {
    var sheet = SpreadsheetApp.getActiveSheet();
    var data = sheet.getDataRange().getValues();


    var headers = data[0];
    var rows = [];

    for (var i = 1; i < data.length; i++) {
        var row = {};
        for (var j = 0; j < headers.length; j++) {
            row[headers[j]] = data[i][j];
        }
        rows.push(row);
    }

    return rows;
}