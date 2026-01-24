function onOpen(e) {
    SpreadsheetApp.getUi()
        .createMenu('🔔 Notifications') // Appears directly in the top menu bar
        .addItem('Configure Settings', 'showPopup')
        .addToUi();
}

function showPopup() {
    const html = HtmlService.createHtmlOutputFromFile('popup')
        .setWidth(450)
        .setHeight(300);
    SpreadsheetApp.getUi().showModalDialog(html, 'Notification Settings');
}