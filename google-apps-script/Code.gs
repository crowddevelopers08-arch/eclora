/* ============================================================
   Eclora Aesthetics - Google Apps Script

   One web app, two tabs in the same spreadsheet:

   1. "Eclora Leads"     <- app/api/submit-lead/route.ts
        { timestamp, name, email, phone, location, treatment, source, sheetTab }

   2. "Client Feedback"  <- app/api/feedback/route.ts  (1-3 star ratings from /review)
        { type: 'feedback', timestamp, name, email, phone, rating, suggestions, source }

   3. "Hair Scan Leads"  <- app/api/hair-scan/route.ts (/hair-scan quiz + photos)
        { type: 'hairscan', timestamp, name, phone, age, gender, concern, stage,
          lifestyle, source, photos: [{ view, label, base64 }] }
        Photos are saved as JPEGs in the Drive folder "Eclora Hair Scan Photos"
        and the row links to them. Needs Drive permission: after pasting
        this version, run `setupSheets` once and approve the new prompt.

   4. "Skin & Hair Consultation Leads"  <- paid funnel /skin-hair-consultation
        a) app/api/submit-lead/route.ts when the checkout form is submitted:
           { type: 'paidlead', timestamp, name, email, phone, treatment, source }
           -> new row, Payment Status "Pending"
        b) app/api/razorpay/webhook/route.ts after Razorpay settles:
           { type: 'payment', timestamp, paymentStatus: 'Paid'|'Failed', amount,
             paymentId, orderId, method, name, phone, email, treatment, source }
           -> updates that lead's row (matched by Payment ID, else the latest
              unpaid row with the same phone). If no row is found (form save
              was lost) a new row is added so no payment is ever missed.

   5. "LHR Treatments"  <- /treatment services form
        { type: 'lhrlead', timestamp, name, phone, treatment, formName,
          source, pageUrl }

   Rows are written by header name instead of fixed column position so a
   tab can tolerate extra manual columns without breaking submissions.

   DEPLOY / UPDATE
     1. Paste this file into Extensions > Apps Script, replacing Code.gs.
     2. Run `setupSheets` once (approve the permissions prompt).
     3. Deploy > Manage deployments > edit the existing web app >
        Version: "New version" > Deploy.
        Editing the existing deployment keeps the same /exec URL, so
        GOOGLE_SHEETS_WEBHOOK_URL does not change.
     4. Optional: run `testFeedback`, `testLead` and `testConsultation`
        to check the tabs.
   ============================================================ */

/* ---------- Leads ---------- */
var DEFAULT_TAB = 'Eclora Leads';
var DEFAULT_HEADER_COLOR = '#4E5426';
var LEAD_HEADERS = ['Timestamp', 'Name', 'Email', 'Phone', 'Location', 'Treatment Concern', 'Source'];
var LEAD_WIDTHS = [170, 170, 220, 130, 150, 220, 260];

/* ---------- Client feedback ---------- */
var FEEDBACK_TAB = 'Client Feedback';
var FEEDBACK_HEADER_COLOR = '#8A6A2E';
var FEEDBACK_HEADERS = ['Timestamp', 'Name', 'Email', 'Phone', 'Rating', 'Suggestions', 'Source', 'Status'];
var FEEDBACK_WIDTHS = [170, 170, 220, 130, 90, 380, 260, 120];

/* ---------- Hair scan (/hair-scan) ---------- */
var HAIRSCAN_TAB = 'Hair Scan Leads';
var HAIRSCAN_HEADER_COLOR = '#333719';
var HAIRSCAN_HEADERS = ['Timestamp', 'Name', 'Phone', 'Age Group', 'Gender', 'Primary Concern', 'Hair Stage', 'Lifestyle', 'Front Hairline Photo', 'Top of the Head Photo', 'Source', 'Status'];
var HAIRSCAN_WIDTHS = [170, 170, 130, 110, 120, 200, 260, 160, 260, 260, 260, 120];
/** Drive folder holding every scan photo (created on first use, private to the deploying account). */
var HAIRSCAN_FOLDER = 'Eclora Hair Scan Photos';
/** Photo view id -> sheet column. Must match PHOTO_VIEWS in lib/hairScan.ts. */
var HAIRSCAN_PHOTO_COLUMNS = { front: 'Front Hairline Photo', crown: 'Top of the Head Photo' };

/* ---------- Paid skin & hair consultation (/skin-hair-consultation) ---------- */
var CONSULT_TAB = 'Skin & Hair Consultation Leads';
var CONSULT_HEADER_COLOR = '#6B4F2A';
var CONSULT_HEADERS = ['Timestamp', 'Name', 'Email', 'Phone', 'Treatment Concern', 'Payment Status', 'Amount', 'Payment ID', 'Order ID', 'Payment Method', 'Payment Updated At', 'Source', 'Status'];
var CONSULT_WIDTHS = [170, 170, 220, 130, 200, 130, 120, 200, 200, 130, 180, 280, 160];
var CONSULT_PAY_COLORS = { 'Paid': '#d9ead3', 'Failed': '#f4cccc', 'Pending': '#fff2cc' };

/* ---------- LHR treatments (/treatment) ---------- */
var LHR_TAB = 'LHR Treatments';
var LHR_HEADER_COLOR = '#4E5426';
var LHR_HEADERS = ['Timestamp', 'Name', 'Phone', 'Treatment Concern', 'Form Name', 'Source', 'Page URL', 'Status'];
var LHR_WIDTHS = [170, 170, 130, 220, 150, 180, 360, 130];

/**
 * Comma-separated addresses that get an email for every new feedback entry,
 * e.g. 'manager@ecloraaesthetics.com, owner@gmail.com'. Leave empty to turn
 * the email off. Mail goes out from the Google account that deploys the script.
 */
var FEEDBACK_NOTIFY_EMAILS = '';

/* ============================================================
   WEB APP ENTRY POINTS
   ============================================================ */

function doGet() {
  return _json({ status: 'Eclora Aesthetics API is live' });
}

function doPost(e) {
  if (!e || !e.postData || !e.postData.contents) {
    return _json({ error: 'Empty request body' });
  }

  var data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return _json({ error: 'Invalid JSON body' });
  }

  // Hair scan photos go to Drive before the sheet lock: uploads take a few
  // seconds and don't need to block other submissions.
  var photoLinks = {};
  if (data.type === 'hairscan') {
    try {
      photoLinks = saveHairScanPhotos(data);
    } catch (err) {
      return _json({ error: 'Photo upload failed: ' + err });
    }
  }

  // Two submissions landing together would otherwise compute the same
  // "next row" and style each other's rows.
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
  } catch (err) {
    return _json({ error: 'Server busy, please retry' });
  }

  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var ts = data.timestamp || _nowIST();

    if (data.type === 'feedback') {
      var fbRow = appendFeedbackRow(getOrCreateFeedbackSheet(ss), data, ts);
      SpreadsheetApp.flush();
      lock.releaseLock();
      _notifyFeedback(data, ts);
      return _json({ success: true, tab: FEEDBACK_TAB, row: fbRow });
    }

    if (data.type === 'hairscan') {
      var hsRow = appendHairScanRow(getOrCreateHairScanSheet(ss), data, ts, photoLinks);
      SpreadsheetApp.flush();
      return _json({ success: true, tab: HAIRSCAN_TAB, row: hsRow, photoLinks: photoLinks });
    }

    if (data.type === 'paidlead') {
      var plRow = appendConsultLead(getOrCreateConsultSheet(ss), data, ts);
      SpreadsheetApp.flush();
      return _json({ success: true, tab: CONSULT_TAB, row: plRow });
    }

    if (data.type === 'lhrlead') {
      var lhrRow = appendLhrLead(getOrCreateLhrSheet(ss), data, ts);
      SpreadsheetApp.flush();
      return _json({ success: true, tab: LHR_TAB, row: lhrRow });
    }

    if (data.type === 'payment') {
      var payResult = updateConsultPayment(getOrCreateConsultSheet(ss), data, ts);
      SpreadsheetApp.flush();
      return _json({ success: true, tab: CONSULT_TAB, row: payResult.row, action: payResult.action });
    }

    // Every other lead goes to the main leads tab, whatever sheetTab the caller sent.
    var row = appendLeadRow(getOrCreateLeadSheet(ss, DEFAULT_TAB), data, ts);
    SpreadsheetApp.flush();
    return _json({ success: true, tab: DEFAULT_TAB, row: row });
  } catch (err) {
    return _json({ error: err.toString() });
  } finally {
    try { lock.releaseLock(); } catch (ignored) {}
  }
}

/* ============================================================
   ONE-TIME SETUP / MANUAL TESTS  (run from the editor)
   ============================================================ */

function authorize() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  Logger.log('Authorized: ' + ss.getName());
}

function setupSheets() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  Logger.log((ss.getSheetByName(DEFAULT_TAB) ? 'OK: ' : 'Created: ') + DEFAULT_TAB);
  getOrCreateLeadSheet(ss, DEFAULT_TAB);

  Logger.log((ss.getSheetByName(FEEDBACK_TAB) ? 'OK: ' : 'Created: ') + FEEDBACK_TAB);
  getOrCreateFeedbackSheet(ss);

  Logger.log((ss.getSheetByName(HAIRSCAN_TAB) ? 'OK: ' : 'Created: ') + HAIRSCAN_TAB);
  getOrCreateHairScanSheet(ss);
  Logger.log('Photo folder: ' + _getOrCreateFolder(HAIRSCAN_FOLDER).getUrl());

  Logger.log((ss.getSheetByName(CONSULT_TAB) ? 'OK: ' : 'Created: ') + CONSULT_TAB);
  getOrCreateConsultSheet(ss);

  Logger.log((ss.getSheetByName(LHR_TAB) ? 'OK: ' : 'Created: ') + LHR_TAB);
  getOrCreateLhrSheet(ss);

  Logger.log('setupSheets complete.');
}

function testFeedback() {
  var res = doPost({ postData: { contents: JSON.stringify({
    type: 'feedback',
    name: 'Test Patient',
    email: 'test@example.com',
    phone: '9876543210',
    rating: '2/5',
    suggestions: 'TEST ROW - safe to delete. Waiting time was longer than expected.',
    source: 'Apps Script testFeedback()'
  }) } });
  Logger.log(res.getContent());
}

function testLead() {
  var res = doPost({ postData: { contents: JSON.stringify({
    name: 'Test Lead',
    email: 'test@example.com',
    phone: '9876543210',
    location: 'Gurugram',
    treatment: 'TEST ROW - safe to delete',
    source: 'Apps Script testLead()'
  }) } });
  Logger.log(res.getContent());
}

function testLhrLead() {
  var res = doPost({ postData: { contents: JSON.stringify({
    type: 'lhrlead',
    name: 'Test LHR Lead',
    phone: '9876543210',
    treatment: 'Laser Hair Reduction',
    formName: 'lhr leads',
    source: 'lhr treatments',
    pageUrl: 'https://example.com/treatment'
  }) } });
  Logger.log(res.getContent());
}

function testHairScan() {
  // 1x1 white JPEG
  var tiny = '/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////wgALCAABAAEBAREA/8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQABPxA=';
  var res = doPost({ postData: { contents: JSON.stringify({
    type: 'hairscan',
    name: 'Test Scan',
    phone: '9876543210',
    age: '26 – 35',
    gender: 'Male',
    concern: 'Hair Thinning',
    stage: 'Stage 2 – Slight recession at the temples',
    lifestyle: 'High Stress',
    source: 'Apps Script testHairScan() - TEST ROW, safe to delete',
    photos: [{ view: 'front', label: 'Front hairline', base64: tiny }]
  }) } });
  Logger.log(res.getContent());
}

/**
 * Adds a Pending lead, then marks it Paid via a fake webhook call.
 * Check the "Skin & Hair Consultation Leads" tab: ONE test row, Payment Status Paid.
 */
function testConsultation() {
  var lead = doPost({ postData: { contents: JSON.stringify({
    type: 'paidlead',
    name: 'Test Consult',
    email: 'test@example.com',
    phone: '9000000001',
    treatment: 'Acne & Scars',
    source: 'Apps Script testConsultation() - TEST ROW, safe to delete'
  }) } });
  Logger.log(lead.getContent());

  var pay = doPost({ postData: { contents: JSON.stringify({
    type: 'payment',
    paymentStatus: 'Paid',
    amount: 'INR 499.00',
    paymentId: 'pay_TEST' + new Date().getTime(),
    orderId: 'order_TEST',
    method: 'upi',
    name: 'Test Consult',
    phone: '919000000001',
    email: 'test@example.com',
    treatment: 'Acne & Scars',
    source: 'Apps Script testConsultation()'
  }) } });
  Logger.log(pay.getContent());
}

/* ============================================================
   PAID SKIN & HAIR CONSULTATION
   ============================================================ */

function getOrCreateConsultSheet(ss) {
  var sheet = ss.getSheetByName(CONSULT_TAB);
  if (sheet) return sheet;

  sheet = ss.insertSheet(CONSULT_TAB);
  _initSheet(sheet, CONSULT_HEADERS, CONSULT_WIDTHS, CONSULT_HEADER_COLOR);

  var statusCol = CONSULT_HEADERS.indexOf('Status') + 1;
  var rule = SpreadsheetApp.newDataValidation()
    .requireValueInList(['New', 'Contacted', 'Consultation Booked', 'Completed', 'Refunded', 'Not Interested'], true)
    .setAllowInvalid(false)
    .build();
  sheet.getRange(2, statusCol, sheet.getMaxRows() - 1, 1).setDataValidation(rule);
  return sheet;
}

function _last10(v) {
  return String(v || '').replace(/\D/g, '').slice(-10);
}

/** Form submitted on the checkout page: new row, payment not made yet. */
function appendConsultLead(sheet, data, ts) {
  var result = _appendByHeaders(sheet, {
    'Timestamp': ts,
    'Name': data.name,
    'Email': data.email,
    'Phone': _last10(data.phone),
    'Treatment Concern': data.treatment,
    'Payment Status': 'Pending',
    'Source': data.source,
    'Status': 'New'
  }, CONSULT_HEADERS, CONSULT_HEADER_COLOR, { textColumns: ['Phone'] });

  styleRow(sheet, result.row, result.headers.length);
  _centerColumns(sheet, result.headers, result.row, ['Phone', 'Payment Status', 'Amount', 'Payment Method', 'Status']);
  _colorPayment(sheet, result.headers, result.row, 'Pending');
  return result.row;
}

/**
 * Razorpay webhook result. Finds the lead's row and fills in the payment:
 *   1. a row that already has this Payment ID (Razorpay retries) -> update it
 *   2. else the newest row with the same phone that is not Paid  -> update it
 *   3. else add a new row (the form save never arrived)
 * A Failed event never overwrites a Paid row, and a late Failed event for a
 * customer who has already paid is ignored instead of adding a stray row.
 */
function updateConsultPayment(sheet, data, ts) {
  var status = data.paymentStatus === 'Paid' ? 'Paid' : 'Failed';
  var phone = _last10(data.phone);

  if (sheet.getLastRow() === 0) _initSheet(sheet, CONSULT_HEADERS, CONSULT_WIDTHS, CONSULT_HEADER_COLOR);
  // Make sure every payment column exists even on an older tab.
  var headers = _ensureHeaders(sheet, CONSULT_HEADERS, CONSULT_HEADER_COLOR);
  var col = function (name) { return headers.indexOf(name); };

  var lastRow = sheet.getLastRow();
  var rows = lastRow > 1 ? sheet.getRange(2, 1, lastRow - 1, headers.length).getValues() : [];

  var target = -1;
  var phoneHasPaid = false;
  for (var i = rows.length - 1; i >= 0; i--) {
    if (data.paymentId && String(rows[i][col('Payment ID')]) === String(data.paymentId)) { target = i; break; }
  }
  if (target === -1 && phone) {
    for (var j = rows.length - 1; j >= 0; j--) {
      if (_last10(rows[j][col('Phone')]) !== phone) continue;
      if (String(rows[j][col('Payment Status')]) === 'Paid') { phoneHasPaid = true; continue; }
      target = j; break;
    }
  }

  if (target !== -1) {
    var rowIndex = target + 2;
    var current = String(rows[target][col('Payment Status')]);
    if (current === 'Paid' && status === 'Failed') {
      return { row: rowIndex, action: 'ignored (already paid)' };
    }
    var updates = {
      'Payment Status': status,
      'Amount': data.amount,
      'Payment ID': data.paymentId,
      'Order ID': data.orderId,
      'Payment Method': data.method,
      'Payment Updated At': ts
    };
    // Fill blanks only; never overwrite what the customer typed in the form.
    if (!rows[target][col('Name')] && data.name) updates['Name'] = data.name;
    if (!rows[target][col('Email')] && data.email) updates['Email'] = data.email;
    if (!rows[target][col('Treatment Concern')] && data.treatment) updates['Treatment Concern'] = data.treatment;

    Object.keys(updates).forEach(function (h) {
      var c = col(h);
      if (c !== -1) sheet.getRange(rowIndex, c + 1).setValue(_safe(updates[h]));
    });
    _colorPayment(sheet, headers, rowIndex, status);
    return { row: rowIndex, action: 'updated' };
  }

  if (status === 'Failed' && phoneHasPaid) {
    return { row: null, action: 'ignored (customer already paid)' };
  }

  var result = _appendByHeaders(sheet, {
    'Timestamp': ts,
    'Name': data.name || 'Razorpay customer',
    'Email': data.email,
    'Phone': phone,
    'Treatment Concern': data.treatment || 'Not specified',
    'Payment Status': status,
    'Amount': data.amount,
    'Payment ID': data.paymentId,
    'Order ID': data.orderId,
    'Payment Method': data.method,
    'Payment Updated At': ts,
    'Source': data.source,
    'Status': 'New'
  }, CONSULT_HEADERS, CONSULT_HEADER_COLOR, { textColumns: ['Phone'] });
  styleRow(sheet, result.row, result.headers.length);
  _centerColumns(sheet, result.headers, result.row, ['Phone', 'Payment Status', 'Amount', 'Payment Method', 'Status']);
  _colorPayment(sheet, result.headers, result.row, status);
  return { row: result.row, action: 'added' };
}

function _colorPayment(sheet, headers, rowIndex, status) {
  var c = headers.indexOf('Payment Status');
  if (c === -1) return;
  sheet.getRange(rowIndex, c + 1)
    .setBackground(CONSULT_PAY_COLORS[status] || null)
    .setFontWeight('bold')
    .setHorizontalAlignment('center');
}

/* ============================================================
   HAIR SCAN
   ============================================================ */

function getOrCreateHairScanSheet(ss) {
  var sheet = ss.getSheetByName(HAIRSCAN_TAB);
  if (sheet) return sheet;

  sheet = ss.insertSheet(HAIRSCAN_TAB);
  _initSheet(sheet, HAIRSCAN_HEADERS, HAIRSCAN_WIDTHS, HAIRSCAN_HEADER_COLOR);

  var statusCol = HAIRSCAN_HEADERS.indexOf('Status') + 1;
  var rule = SpreadsheetApp.newDataValidation()
    .requireValueInList(['New', 'Contacted', 'Consultation Booked', 'Not Interested'], true)
    .setAllowInvalid(false)
    .build();
  sheet.getRange(2, statusCol, sheet.getMaxRows() - 1, 1).setDataValidation(rule);
  return sheet;
}

/**
 * Writes each photo into HAIRSCAN_FOLDER/<yyyy-MM>/ and returns
 * { viewId: fileUrl }. Files stay private to the deploying account; share
 * the folder with the team that follows up on these leads.
 */
function saveHairScanPhotos(data) {
  var photos = data.photos || [];
  if (!photos.length) return {};

  var month = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM');
  var root = _getOrCreateFolder(HAIRSCAN_FOLDER);
  var it = root.getFoldersByName(month);
  var folder = it.hasNext() ? it.next() : root.createFolder(month);

  var stamp = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd_HHmmss');
  var who = String(data.name || 'client').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
  var phone = String(data.phone || '').replace(/\D/g, '');

  var links = {};
  photos.forEach(function (p) {
    if (!p || !p.base64 || !HAIRSCAN_PHOTO_COLUMNS[p.view]) return;
    var bytes = Utilities.base64Decode(p.base64);
    var blob = Utilities.newBlob(bytes, 'image/jpeg', stamp + '_' + who + '_' + phone + '_' + p.view + '.jpg');
    var file = folder.createFile(blob);
    file.setDescription('Hair scan - ' + (p.label || p.view) + ' - ' + (data.name || '') + ' ' + phone);
    links[p.view] = file.getUrl();
  });
  return links;
}

function appendHairScanRow(sheet, data, ts, photoLinks) {
  var values = {
    'Timestamp': ts,
    'Name': data.name,
    'Phone': data.phone,
    'Age Group': data.age,
    'Gender': data.gender,
    'Primary Concern': data.concern,
    'Hair Stage': data.stage,
    'Lifestyle': data.lifestyle,
    'Source': data.source,
    'Status': 'New'
  };
  Object.keys(HAIRSCAN_PHOTO_COLUMNS).forEach(function (view) {
    values[HAIRSCAN_PHOTO_COLUMNS[view]] = photoLinks[view] || 'Not provided';
  });

  var result = _appendByHeaders(sheet, values, HAIRSCAN_HEADERS, HAIRSCAN_HEADER_COLOR, { textColumns: ['Phone'] });
  styleRow(sheet, result.row, result.headers.length);
  _centerColumns(sheet, result.headers, result.row, ['Phone', 'Age Group', 'Status']);
  return result.row;
}

function _getOrCreateFolder(name) {
  var it = DriveApp.getFoldersByName(name);
  return it.hasNext() ? it.next() : DriveApp.createFolder(name);
}

/* ============================================================
   LEADS
   ============================================================ */

function createLeadSheet(ss, tabName) {
  var sheet = ss.insertSheet(tabName);
  _initSheet(sheet, LEAD_HEADERS, LEAD_WIDTHS, DEFAULT_HEADER_COLOR);
  return sheet;
}

function getOrCreateLeadSheet(ss, tabName) {
  return ss.getSheetByName(tabName) || createLeadSheet(ss, tabName);
}

function appendLeadRow(sheet, data, ts) {
  var result = _appendByHeaders(sheet, {
    'Timestamp': ts,
    'Name': data.name,
    'Email': data.email,
    'Phone': data.phone,
    'Location': data.location,
    'Treatment Concern': data.treatment,
    'Source': data.source
  }, LEAD_HEADERS, DEFAULT_HEADER_COLOR, { textColumns: ['Phone'] });

  styleRow(sheet, result.row, result.headers.length);
  _centerColumns(sheet, result.headers, result.row, ['Phone']);
  return result.row;
}

/* ============================================================
   LHR TREATMENTS
   ============================================================ */

function getOrCreateLhrSheet(ss) {
  var sheet = ss.getSheetByName(LHR_TAB);
  if (sheet) return sheet;

  sheet = ss.insertSheet(LHR_TAB);
  _initSheet(sheet, LHR_HEADERS, LHR_WIDTHS, LHR_HEADER_COLOR);

  var statusCol = LHR_HEADERS.indexOf('Status') + 1;
  var rule = SpreadsheetApp.newDataValidation()
    .requireValueInList(['New', 'Contacted', 'Consultation Booked', 'Completed', 'Not Interested'], true)
    .setAllowInvalid(false)
    .build();
  sheet.getRange(2, statusCol, sheet.getMaxRows() - 1, 1).setDataValidation(rule);
  return sheet;
}

function appendLhrLead(sheet, data, ts) {
  var result = _appendByHeaders(sheet, {
    'Timestamp': ts,
    'Name': data.name,
    'Phone': data.phone,
    'Treatment Concern': data.treatment,
    'Form Name': data.formName || 'lhr leads',
    'Source': data.source || 'lhr treatments',
    'Page URL': data.pageUrl || '',
    'Status': 'New'
  }, LHR_HEADERS, LHR_HEADER_COLOR, { textColumns: ['Phone'] });

  styleRow(sheet, result.row, result.headers.length);
  _centerColumns(sheet, result.headers, result.row, ['Phone', 'Status']);
  return result.row;
}

/* ============================================================
   CLIENT FEEDBACK
   ============================================================ */

function getOrCreateFeedbackSheet(ss) {
  var sheet = ss.getSheetByName(FEEDBACK_TAB);
  if (sheet) return sheet;

  sheet = ss.insertSheet(FEEDBACK_TAB);
  _initSheet(sheet, FEEDBACK_HEADERS, FEEDBACK_WIDTHS, FEEDBACK_HEADER_COLOR);

  // Status column: a dropdown the team updates as they follow up.
  var statusCol = FEEDBACK_HEADERS.indexOf('Status') + 1;
  var rule = SpreadsheetApp.newDataValidation()
    .requireValueInList(['New', 'Contacted', 'Resolved'], true)
    .setAllowInvalid(false)
    .build();
  sheet.getRange(2, statusCol, sheet.getMaxRows() - 1, 1).setDataValidation(rule);

  return sheet;
}

function appendFeedbackRow(sheet, data, ts) {
  var result = _appendByHeaders(sheet, {
    'Timestamp': ts,
    'Name': data.name,
    'Email': data.email,
    'Phone': data.phone,
    'Rating': data.rating,
    'Suggestions': data.suggestions,
    'Source': data.source,
    'Status': 'New'
  }, FEEDBACK_HEADERS, FEEDBACK_HEADER_COLOR, { textColumns: ['Phone', 'Rating'] });

  // Suggestions can run long: wrap and let the row grow instead of the
  // fixed 36px height used for leads.
  styleRow(sheet, result.row, result.headers.length, { fixedHeight: false });
  _centerColumns(sheet, result.headers, result.row, ['Phone', 'Rating', 'Status']);
  var idx = result.headers.indexOf('Suggestions');
  if (idx !== -1) {
    sheet.getRange(result.row, idx + 1).setWrap(true).setVerticalAlignment('top');
  }
  return result.row;
}

function _notifyFeedback(data, ts) {
  var to = String(FEEDBACK_NOTIFY_EMAILS || '').trim();
  if (!to) return;

  try {
    var body = [
      'New client feedback from the review page.',
      '',
      'Rating:      ' + (data.rating || 'Not given'),
      'Name:        ' + (data.name || ''),
      'Phone:       ' + (data.phone || ''),
      'Email:       ' + (data.email || ''),
      'Received:    ' + ts,
      '',
      'Suggestions:',
      String(data.suggestions || ''),
      '',
      'Sheet: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl()
    ].join('\n');

    MailApp.sendEmail({
      to: to,
      subject: 'Eclora feedback (' + (data.rating || 'no rating') + ') - ' + (data.name || 'Client'),
      body: body,
      replyTo: data.email || undefined
    });
  } catch (err) {
    // The row is already saved; a mail failure must not fail the submission.
    Logger.log('Feedback email failed: ' + err);
  }
}

/* ============================================================
   SHARED HELPERS
   ============================================================ */

function _json(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function _nowIST() {
  return Utilities.formatDate(new Date(), 'Asia/Kolkata', 'dd/MM/yyyy, hh:mm:ss a');
}

/**
 * Free text from a public form must never be read as a formula: a value
 * starting with = + - or @ is stored as plain text.
 */
function _safe(value) {
  if (value === null || value === undefined) return '';
  var s = String(value).trim();
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function _initSheet(sheet, headers, widths, color) {
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  _styleHeader(sheet, headers.length, color);
  _setWidths(sheet, widths);
  sheet.setFrozenRows(1);
  _addFilter(sheet, headers.length);
}

function _styleHeader(sheet, colCount, bgColor) {
  sheet.getRange(1, 1, 1, colCount)
    .setBackground(bgColor || DEFAULT_HEADER_COLOR)
    .setFontColor('#ffffff')
    .setFontWeight('bold')
    .setFontSize(11)
    .setHorizontalAlignment('center')
    .setVerticalAlignment('middle');
  sheet.setRowHeight(1, 42);
}

function styleRow(sheet, rowIndex, colCount, opts) {
  var fixedHeight = !opts || opts.fixedHeight !== false;
  var row = sheet.getRange(rowIndex, 1, 1, colCount);
  row.setBackground(rowIndex % 2 === 0 ? '#f8f6f2' : '#ffffff')
    .setFontColor('#1a1c1b')
    .setFontSize(10)
    .setVerticalAlignment('middle')
    .setHorizontalAlignment('left');
  row.setBorder(false, false, true, false, false, false, '#e5dfd6', SpreadsheetApp.BorderStyle.SOLID);
  if (fixedHeight) sheet.setRowHeight(rowIndex, 36);
}

function _setWidths(sheet, widths) {
  widths.forEach(function (w, i) { sheet.setColumnWidth(i + 1, w); });
}

function _addFilter(sheet, colCount) {
  try {
    if (!sheet.getFilter()) sheet.getRange(1, 1, 1, colCount).createFilter();
  } catch (err) {
    Logger.log('Filter skipped on ' + sheet.getName() + ': ' + err);
  }
}

/**
 * Write one row, matching values to the tab's current header row.
 * `opts.textColumns` are formatted as plain text first so phone numbers
 * and ratings like "2/5" are not turned into numbers or dates.
 */
function _appendByHeaders(sheet, valueMap, defaultHeaders, headerColor, opts) {
  if (sheet.getLastRow() === 0) {
    _initSheet(sheet, defaultHeaders, [], headerColor);
  }

  var headers = _ensureHeaders(sheet, defaultHeaders, headerColor);

  var row = headers.map(function (h) {
    return Object.prototype.hasOwnProperty.call(valueMap, h) ? _safe(valueMap[h]) : '';
  });

  var nextRow = sheet.getLastRow() + 1;
  var textColumns = (opts && opts.textColumns) || [];
  textColumns.forEach(function (name) {
    var idx = headers.indexOf(name);
    if (idx !== -1) sheet.getRange(nextRow, idx + 1).setNumberFormat('@');
  });
  sheet.getRange(nextRow, 1, 1, headers.length).setValues([row]);

  return { row: nextRow, headers: headers };
}

/**
 * Returns the tab's header row, first appending any default header that is
 * missing (columns added to the defaults after the tab was created).
 */
function _ensureHeaders(sheet, defaultHeaders, headerColor) {
  var lastCol = sheet.getLastColumn();
  var headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(function (h) {
    return String(h).trim();
  });
  defaultHeaders.forEach(function (h) {
    if (headers.indexOf(h) === -1) {
      headers.push(h);
      sheet.getRange(1, headers.length).setValue(h);
      _styleHeader(sheet, headers.length, headerColor);
    }
  });
  return headers;
}

function _centerColumns(sheet, headers, rowIndex, names) {
  names.forEach(function (name) {
    var idx = headers.indexOf(name);
    if (idx !== -1) sheet.getRange(rowIndex, idx + 1).setHorizontalAlignment('center');
  });
}
