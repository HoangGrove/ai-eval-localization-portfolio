/**
 * Adds a custom "QA Tools" menu to Google Sheets on open.
 */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('QA Tools')
    .addItem('Run QA Report (To_Fix + Summary)', 'runQAReport')
    .addToUi();
}

/**
 * Filters DRIFT and WRONG rows into "To_Fix" and builds a status breakdown in "Summary".
 */
function runQAReport() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const dataSheet = ss.getSheetByName('Data');

  if (!dataSheet) {
    SpreadsheetApp.getUi().alert('Sheet "Data" not found. Please check the tab name.');
    return;
  }

  const values = dataSheet.getDataRange().getValues();
  if (values.length < 2) {
    SpreadsheetApp.getUi().alert('Sheet "Data" needs a header row and at least one data row.');
    return;
  }

  const headers = values[0];
  const rows = values.slice(1).filter(row => row.some(cell => String(cell).trim() !== ''));

  // Column D ("Status") is index 3
  const statusCol = 3;
  const toFixRows = [];
  const counts = { CLEAN: 0, DRIFT: 0, WRONG: 0, BLANK: 0 };

  rows.forEach(row => {
    const status = String(row[statusCol] || '').trim().toUpperCase();
    if (status === 'CLEAN') {
      counts.CLEAN++;
    } else if (status === 'DRIFT') {
      counts.DRIFT++;
      toFixRows.push(row);
    } else if (status === 'WRONG') {
      counts.WRONG++;
      toFixRows.push(row);
    } else {
      counts.BLANK++;
    }
  });

  // 1. Create or reset "To_Fix" tab
  let toFixSheet = ss.getSheetByName('To_Fix');
  if (!toFixSheet) {
    toFixSheet = ss.insertSheet('To_Fix');
  } else {
    toFixSheet.clear();
  }

  const toFixOutput = [headers, ...toFixRows];
  toFixSheet.getRange(1, 1, toFixOutput.length, headers.length).setValues(toFixOutput);
  toFixSheet.getRange(1, 1, 1, headers.length).setFontWeight('bold').setBackground('#fce8e6');
  toFixSheet.autoResizeColumns(1, headers.length);

  // 2. Create or reset "Summary" tab
  let summarySheet = ss.getSheetByName('Summary');
  if (!summarySheet) {
    summarySheet = ss.insertSheet('Summary');
  } else {
    summarySheet.clear();
  }

  const total = rows.length;
  const pct = (n) => (total > 0 ? n / total : 0);

  const summaryData = [
    ['Status', 'Count', 'Percentage'],
    ['CLEAN', counts.CLEAN, pct(counts.CLEAN)],
    ['DRIFT', counts.DRIFT, pct(counts.DRIFT)],
    ['WRONG', counts.WRONG, pct(counts.WRONG)],
    ['BLANK / Unreviewed', counts.BLANK, pct(counts.BLANK)],
    ['TOTAL', total, total > 0 ? 1 : 0]
  ];

  summarySheet.getRange(1, 1, summaryData.length, 3).setValues(summaryData);
  summarySheet.getRange('A1:C1').setFontWeight('bold').setBackground('#e8f0fe');
  summarySheet.getRange('A6:C6').setFontWeight('bold').setBackground('#f1f3f4');
  summarySheet.getRange('C2:C6').setNumberFormat('0.0%');
  summarySheet.autoResizeColumns(1, 3);

  ss.toast(
    `Filtered ${toFixRows.length} rows into "To_Fix" and updated "Summary".`,
    'QA Tools Complete',
    5
  );
}
