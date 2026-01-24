function writeSheetDataToHTML(data) {
    if (data.length === 0) return "<p>No new updates this week.</p>";

    var tableStyle = 'style="border-collapse: collapse; width: 100%; font-family: sans-serif; font-size: 14px; border: 1px solid #ddd;"';
    var thStyle = 'style="background-color: #f2f2f2; border: 1px solid #ddd; padding: 12px; text-align: left; color: #333;"';
    var tdStyle = 'style="border: 1px solid #ddd; padding: 8px; text-align: left;"';

    var html = '<table ' + tableStyle + '><tr>';

    // Headers
    Object.keys(data[0]).forEach(function (header) {
        html += '<th ' + thStyle + '>' + header + '</th>';
    });
    html += '</tr>';

    // Rows
    data.forEach(function (row, index) {
        var rowBg = (index % 2 === 0) ? '' : 'style="background-color: #f9f9f9;"';
        html += '<tr ' + rowBg + '>';

        Object.keys(row).forEach(function (key) {
            html += '<td ' + tdStyle + '>' + row[key] + '</td>';
        });
        html += '</tr>';
    });

    html += '</table>';
    return html;
}