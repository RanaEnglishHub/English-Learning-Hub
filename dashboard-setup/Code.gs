/**
 * English Learning Hub — Google Sheet backend
 * Prepared for Miss Rana Rayes.
 *
 * Paste this whole file into Extensions → Apps Script of your Google Sheet.
 * Then follow the steps in SETUP-STEPS.md (same folder).
 *
 * What it stores (tab "Activity"): time, an anonymous device ID, emirate,
 * school name, grade & track, page, what happened (visit / activity / score),
 * the activity name and the score.
 * A student's NAME is stored only when they enter a valid class code from
 * the "Classes" tab (your own classes).
 *
 * Your dashboard password is NOT in this file. You set it in
 * Project Settings → Script Properties → DASHBOARD_PASSWORD.
 */

var ACTIVITY_SHEET = 'Activity';
var CLASSES_SHEET = 'Classes';
var ACTIVITY_HEADERS = ['Time', 'Device ID', 'Emirate', 'School', 'Grade & track',
  'Class code', 'Student name', 'Page', 'Event', 'Activity', 'Score', 'Out of'];

/* ---------- one-time setup: run this once from the editor ---------- */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var a = ss.getSheetByName(ACTIVITY_SHEET) || ss.insertSheet(ACTIVITY_SHEET);
  if (a.getLastRow() === 0) {
    a.appendRow(ACTIVITY_HEADERS);
    a.setFrozenRows(1);
    a.getRange(1, 1, 1, ACTIVITY_HEADERS.length).setFontWeight('bold');
  }
  var c = ss.getSheetByName(CLASSES_SHEET) || ss.insertSheet(CLASSES_SHEET);
  if (c.getLastRow() === 0) {
    c.appendRow(['Class code', 'Class name', 'Active (yes/no)']);
    c.appendRow(['RR-12ADV', 'Grade 12 Advanced', 'yes']);
    c.appendRow(['RR-9ADV', 'Grade 9 Advanced', 'yes']);
    c.setFrozenRows(1);
    c.getRange(1, 1, 1, 3).setFontWeight('bold');
  }
}

/* ---------- helpers ---------- */
function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
function clean_(v, max) {
  v = (v === undefined || v === null) ? '' : String(v);
  v = v.replace(/[\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim();
  if (/^[=+\-@]/.test(v)) v = "'" + v;          // stop spreadsheet formulas
  return v.slice(0, max || 120);
}
function classes_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CLASSES_SHEET);
  var out = {};
  if (!sh || sh.getLastRow() < 2) return out;
  sh.getRange(2, 1, sh.getLastRow() - 1, 3).getValues().forEach(function (r) {
    var code = String(r[0]).trim().toUpperCase();
    var active = String(r[2]).trim().toLowerCase() !== 'no';
    if (code && active) out[code] = String(r[1]).trim() || code;
  });
  return out;
}
function passwordOk_(pw) {
  var real = PropertiesService.getScriptProperties().getProperty('DASHBOARD_PASSWORD');
  return !!real && String(pw) === real;
}

/* ---------- GET: school suggestions and class-code check ---------- */
function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.action === 'schools') {
    var cache = CacheService.getScriptCache();
    var hit = cache.get('schools');
    if (hit) return json_({ ok: true, schools: JSON.parse(hit) });
    var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ACTIVITY_SHEET);
    var counts = {};
    if (sh && sh.getLastRow() > 1) {
      sh.getRange(2, 3, sh.getLastRow() - 1, 2).getValues().forEach(function (r) {
        var name = String(r[1]).trim();
        if (!name) return;
        var key = name.toLowerCase();
        if (!counts[key]) counts[key] = { name: name, emirate: String(r[0]), n: 0 };
        counts[key].n++;
      });
    }
    var list = Object.keys(counts).map(function (k) { return counts[k]; })
      .filter(function (s) { return s.n >= 2; })              // ignore one-off typos
      .sort(function (a, b) { return b.n - a.n; })
      .slice(0, 400)
      .map(function (s) { return { name: s.name, emirate: s.emirate }; });
    cache.put('schools', JSON.stringify(list), 600);
    return json_({ ok: true, schools: list });
  }
  if (p.action === 'stats') {
    var sc = CacheService.getScriptCache();
    var cached = sc.get('stats');
    if (cached) return json_(JSON.parse(cached));
    var ash = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ACTIVITY_SHEET);
    var devices = {}, schools = {};
    if (ash && ash.getLastRow() > 1) {
      ash.getRange(2, 2, ash.getLastRow() - 1, 4).getValues().forEach(function (r) {
        var dev = String(r[0]).trim(), school = String(r[2]).toLowerCase().replace(/\s+/g, ' ').trim();
        if (!dev || String(r[3]).indexOf('Teacher') === 0) return;   // skip teachers and visitors
        devices[dev] = 1;
        if (school.length >= 3) schools[school] = 1;
      });
    }
    var out = { ok: true, students: Object.keys(devices).length, schools: Object.keys(schools).length };
    sc.put('stats', JSON.stringify(out), 1800);   // refresh every 30 minutes
    return json_(out);
  }
  if (p.action === 'checkcode') {
    var code = String(p.code || '').trim().toUpperCase();
    var c = classes_();
    return json_(c[code] ? { ok: true, className: c[code] } : { ok: false });
  }
  return json_({ ok: true, service: 'English Learning Hub' });
}

/* ---------- POST: log events, or send data to the dashboard ---------- */
function doPost(e) {
  var body = {};
  try { body = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false }); }

  if (body.action === 'data') {
    if (!passwordOk_(body.pw)) return json_({ ok: false, error: 'password' });
    var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ACTIVITY_SHEET);
    var rows = (sh && sh.getLastRow() > 1)
      ? sh.getRange(2, 1, sh.getLastRow() - 1, ACTIVITY_HEADERS.length).getValues()
      : [];
    rows = rows.map(function (r) {
      r[0] = (r[0] instanceof Date) ? r[0].toISOString() : String(r[0]);
      return r;
    });
    return json_({ ok: true, headers: ACTIVITY_HEADERS, rows: rows, classes: classes_() });
  }

  if (body.action === 'log') {
    var events = Array.isArray(body.events) ? body.events.slice(0, 30) : [];
    var s = body.student || {};
    var code = clean_(s.classCode, 20).toUpperCase();
    var cls = classes_();
    var validCode = code && cls[code];
    var name = validCode ? clean_(s.name, 60) : '';   // names only for your classes
    var base = [clean_(s.deviceId, 40), clean_(s.emirate, 30), clean_(s.school, 80),
      clean_(s.grade, 40), validCode ? code : '', name];
    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ACTIVITY_SHEET);
      var out = events.map(function (ev) {
        var score = Number(ev.score), total = Number(ev.total);
        return [new Date()].concat(base, [clean_(ev.page, 120), clean_(ev.type, 20),
          clean_(ev.label, 120),
          isFinite(score) && ev.score !== '' && ev.score !== undefined ? score : '',
          isFinite(total) && ev.total !== '' && ev.total !== undefined ? total : '']);
      });
      if (out.length) {
        sheet.getRange(sheet.getLastRow() + 1, 1, out.length, ACTIVITY_HEADERS.length).setValues(out);
      }
    } finally {
      lock.releaseLock();
    }
    return json_({ ok: true });
  }
  return json_({ ok: false });
}
