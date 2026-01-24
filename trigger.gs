function saveTriggerConfig(emailJSON, interval) {
    const props = PropertiesService.getScriptProperties();

    props.setProperty('recipientList', emailJSON);
    props.setProperty('interval', interval);

    updateTrigger(interval);
    return "Settings saved! Emails will be sent to: " + emailJSON;
}



function updateTrigger(intervalJSON) {
    const triggerName = 'sendAutomatedEmail';
    const interval = JSON.parse(intervalJSON);
    const triggers = ScriptApp.getProjectTriggers();


    triggers.forEach(t => {
        if (t.getHandlerFunction() === triggerName) {
            ScriptApp.deleteTrigger(t);
        }
    });




    switch (interval.interval) {
        case 'minute':
            ScriptApp.newTrigger(triggerName)
                .timeBased()
                .everyMinutes(parseInt(interval.value))
                .create()
        case 'hour':
            ScriptApp.newTrigger(triggerName)
                .timeBased()
                .everyHours(parseInt(interval.value))
                .create()
        case 'week':
            if (interval.value == null || interval.timeOfDay == null) {
                return 'ERROR: No Value or Time of Day defined'
            }
            // Monday at 12 AM
            ScriptApp.newTrigger(triggerName)
                .timeBased()
                .onWeekDay(ScriptApp.WeekDay[interval.value.toUpperCase()])
                .atHour(parseInt(interval.timeOfDay))
                .nearMinute(0)
                .create();

        default:
            return 'ERROR: No Interval Defined';
    }
}