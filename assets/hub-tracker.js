/* English Learning Hub — student sign-in window + activity tracking.
   Shared by every page. Works with assets/hub-config.js.
   Collects: emirate, school name, grade & track, pages visited, activities
   opened and scores shown on screen. A name is asked for ONLY when the
   student enters a class code from their teacher. */
(function () {
  'use strict';
  var CFG = window.HUB_CONFIG || {};
  var API = (CFG.API_URL || '').trim();
  if (!API || window.__hubTrackerLoaded) return;
  window.__hubTrackerLoaded = true;

  // Test mode: only devices switched on with ?hubtest=1 see the sign-in window
  if (!CFG.ON_FOR_ALL_STUDENTS) {
    var test = false;
    try {
      var q = new URLSearchParams(location.search).get('hubtest');
      if (q === '1') localStorage.setItem('elh_test', '1');
      if (q === '0') localStorage.removeItem('elh_test');
      test = localStorage.getItem('elh_test') === '1';
    } catch (e) {}
    if (!test) return;
  }

  var KEY = 'elh_student_v1';
  var EMIRATES = ['Abu Dhabi', 'Dubai', 'Sharjah', 'Ajman', 'Umm Al Quwain', 'Ras Al Khaimah', 'Fujairah'];
  var GRADES = ['Grade 9 General', 'Grade 9 Advanced', 'Grade 10 General', 'Grade 10 Advanced',
    'Grade 11 General', 'Grade 11 Advanced', 'Grade 12 General', 'Grade 12 Advanced', 'Teacher / visitor'];

  /* ---------- storage (never breaks the page) ---------- */
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; } }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  function newId() {
    try { return crypto.randomUUID(); } catch (e) {
      return 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
    }
  }
  var student = load();

  /* ---------- page name: folder + file, e.g. "grade9-advanced/" ---------- */
  var page = (function () {
    var p = location.pathname.replace(/^\/English-Learning-Hub/i, '');
    return (p || '/').replace(/index\.html$/, '') || '/';
  })();

  /* ---------- sending ---------- */
  var queue = [];
  function post(payload) {
    // No cookies: a browser signed in to several Google accounts can otherwise be refused
    try {
      fetch(API, { method: 'POST', mode: 'no-cors', keepalive: true, credentials: 'omit',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
    } catch (e) {}
  }
  function flush(beacon) {
    if (!student || !queue.length) return;
    var events = queue.splice(0, 30);
    post({ action: 'log', student: student, events: events });
    if (queue.length) flush(beacon);
  }
  function track(type, label, score, total) {
    queue.push({ page: page, type: type, label: String(label || '').slice(0, 120),
      score: score === undefined ? '' : score, total: total === undefined ? '' : total });
    clearTimeout(flushTimer);
    flushTimer = setTimeout(function () { flush(false); }, 1500);   // send soon after each event
  }
  var flushTimer;
  // Pages that report their own scores (Term 2 engine) call HubTrack.score(...) and set HUB_MANUAL_SCORES
  window.HubTrack = {
    activity: function (label) { if (student && label && !opened[label]) { opened[label] = 1; track('activity', label); } },
    score: function (label, score, total) { if (student) track('score', label, score, total); }
  };
  setInterval(function () { flush(false); }, 8000);
  addEventListener('pagehide', function () { flush(true); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) flush(true); });

  /* ---------- what counts as an activity / a score ---------- */
  var ACTIVITY_WORDS = /(explore|start|open|begin|lab\b|maze|reading|writing|vocabulary|vocab|grammar|practi[cs]e|test|passage|quiz|revision|studio|detective|unit|chapter|lesson|topic|task|challenge|workshop|exam|library|guide)/i;
  var NOT_ACTIVITY = /(check|submit|finish|next|previous|prev\b|back|reset|retry|try again|hub|print|close|show answer|hide|clear|delete|change|sign|copy)/i;
  var NO_SCORE = /(view results|print|home|back|hub|explore|close|change)/i;
  var SCORE_RE = /(?:^|[^\d])(\d{1,3})\s*(?:\/|out of)\s*(\d{1,3})(?!\d)/i;

  function textOf(el) {
    return (el.innerText || el.textContent || el.value || '').replace(/\s+/g, ' ').replace(/[→←↗›»]/g, '').trim();
  }
  var opened = {}, currentActivity = '', lastScoreKey = '', lastScoreAt = 0;

  function headingBefore(node) {
    var el = node && node.nodeType === 1 ? node : node && node.parentElement;
    for (var i = 0; el && i < 8; i++, el = el.parentElement) {
      if (!el.querySelector) continue;
      var hs = el.querySelectorAll('h1,h2,h3,h4');
      for (var j = 0; j < hs.length; j++) {
        var ht = textOf(hs[j]);
        if (ht && !/^\d+\s+(questions?|passages?|topics?|items?)$/i.test(ht)) return ht.slice(0, 80);
      }
    }
    return '';
  }

  function watchForScore(btnText) {
    var found = false;
    var obs = new MutationObserver(function (records) {
      if (found) return;
      for (var i = 0; i < records.length && !found; i++) {
        var r = records[i], nodes = [];
        if (r.type === 'characterData') nodes.push(r.target);
        for (var j = 0; j < r.addedNodes.length; j++) nodes.push(r.addedNodes[j]);
        for (var k = 0; k < nodes.length && !found; k++) {
          var n = nodes[k];
          if (n.nodeType === 1 && n.closest && n.closest('#elh-root')) continue;
          var t = ((n.nodeType === 1 && n.innerText) || n.textContent || '').replace(/\s+/g, ' ').slice(0, 3000);   // innerText keeps gaps between boxes
          var m = t.match(SCORE_RE);
          if (!m) continue;
          var before = t.slice(Math.max(0, m.index - 25), m.index).toLowerCase();
          if (/question|step|page|item|best|previous|last time/.test(before)) continue;
          var sc = +m[1], tot = +m[2];
          if (!(tot > 0 && sc <= tot && tot <= 300)) continue;
          found = true;
          var label = headingBefore(n) || currentActivity || btnText || document.title;
          var keyS = label + '|' + sc + '|' + tot;
          if (keyS === lastScoreKey && Date.now() - lastScoreAt < 5000) return;
          lastScoreKey = keyS; lastScoreAt = Date.now();
          track('score', label, sc, tot);
        }
      }
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    setTimeout(function () { obs.disconnect(); }, 2500);
  }

  document.addEventListener('click', function (e) {
    if (!student) return;
    var el = e.target && e.target.closest &&
      e.target.closest('button, a, [onclick], [role="button"], input[type="button"], input[type="submit"]');
    if (!el || el.closest('#elh-root')) return;
    var t = textOf(el).slice(0, 90);
    if (!t) return;
    if (!window.HUB_MANUAL_SCORES && !NO_SCORE.test(t)) watchForScore(t);   // scores can appear after Check, Finish or the last Next
    if (t.length >= 3 && ACTIVITY_WORDS.test(t) && !NOT_ACTIVITY.test(t)) {
      // "Explore →" alone says little: use the card's heading instead
      if (/^(explore|start|open|begin|go|practi[cs]e)( (now|here|learning|activity))?$/i.test(t)) {
        var h = headingBefore(el.parentElement || el);
        if (h) t = h;
      }
      currentActivity = t;
      if (!opened[t]) { opened[t] = 1; track('activity', t); }
    }
  }, true);

  /* ---------- the sign-in window (kept separate from page styles) ---------- */
  var root, shadow;
  function el(tag, attrs, html) {
    var x = document.createElement(tag);
    for (var a in attrs || {}) x.setAttribute(a, attrs[a]);
    if (html !== undefined) x.innerHTML = html;
    return x;
  }
  var CSS = ':host{all:initial}*{box-sizing:border-box;font-family:Arial,Helvetica,sans-serif}' +
    '.back{position:fixed;inset:0;background:rgba(10,25,45,.55);display:flex;align-items:center;justify-content:center;z-index:2147483646;padding:16px}' +
    '.card{background:#fff;color:#18344c;border-radius:16px;max-width:430px;width:100%;padding:22px 22px 18px;box-shadow:0 12px 40px rgba(0,0,0,.3);max-height:92vh;overflow:auto}' +
    'h2{margin:0 0 4px;font-size:20px;color:#142943}p.sub{margin:0 0 14px;font-size:14px;color:#4a6075;line-height:1.45}' +
    'label{display:block;font-size:13px;font-weight:700;margin:12px 0 5px}' +
    'select,input{width:100%;padding:10px 11px;border:1.5px solid #cbd7e4;border-radius:9px;font-size:15px;color:#18344c;background:#fff}' +
    'select:focus,input:focus{outline:2px solid #0a807e;border-color:#0a807e}' +
    '.hint{font-size:12px;color:#5f7386;margin-top:4px}' +
    '.link{background:none;border:0;color:#0a807e;font-size:13px;font-weight:700;padding:0;margin-top:14px;cursor:pointer;text-decoration:underline}' +
    '.box{background:#f2f7fb;border-radius:10px;padding:2px 12px 12px;margin-top:10px}' +
    '.ok{color:#17703a;font-size:13px;font-weight:700;margin-top:6px}.err{color:#b3261e;font-size:13px;font-weight:700;margin-top:6px}' +
    '.go{width:100%;margin-top:18px;background:#0a807e;color:#fff;border:0;border-radius:10px;padding:12px;font-size:16px;font-weight:700;cursor:pointer}' +
    '.go:disabled{background:#9db5c4;cursor:not-allowed}' +
    '.privacy{font-size:11.5px;color:#61758a;margin-top:12px;line-height:1.45}' +
    '.pill{position:fixed;right:14px;bottom:16px;z-index:2147483645;background:#fff;color:#142943;border:1.5px solid #cbd7e4;border-radius:999px;padding:8px 13px;font-size:13px;font-weight:700;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.15);max-width:62vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '@media print{.pill,.back{display:none}}';

  function mount() {
    if (root) return;
    root = el('div', { id: 'elh-root' });
    document.body.appendChild(root);
    shadow = root.attachShadow ? root.attachShadow({ mode: 'open' }) : root;
    shadow.appendChild(el('style', {}, CSS));
  }

  function showPill() {
    mount();
    var old = shadow.querySelector('.pill'); if (old) old.remove();
    if (!student) return;
    var who = student.name ? student.name.split(' ')[0] + ' · ' : '';
    var pill = el('button', { class: 'pill', title: 'Change my school or grade' });
    pill.textContent = '🏫 ' + who + student.grade.replace('Grade ', 'G') + ' · Change';
    pill.onclick = function () { openForm(); };
    shadow.appendChild(pill);
  }

  function opt(v, sel) { return '<option' + (v === sel ? ' selected' : '') + '>' + v + '</option>'; }
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var TERM = 't2';
  function openForm(mode) {
    mount();
    var s = student || {};
    var t2 = mode === 'term2';
    var back = el('div', { class: 'back', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'elh-t' });
    back.innerHTML =
      '<div class="card">' +
      (t2 ? '<h2 id="elh-t">Welcome to Term 2 🟣</h2>' +
        '<p class="sub">Please check your details for Term 2. <b>Did your teacher give you a class code?</b> Enter it below so your work counts for your class. Students from other schools: leave the code empty.</p>'
      : '<h2 id="elh-t">Welcome to the English Learning Hub 👋</h2>' +
        '<p class="sub">Tell us where you study so your teacher can improve the activities. It takes 10 seconds.</p>') +
      '<label for="em">Emirate</label><select id="em"><option value="">Choose your emirate</option>' +
      EMIRATES.map(function (x) { return opt(x, s.emirate); }).join('') + '</select>' +
      '<label for="sc">School name</label><input id="sc" list="elh-schools" maxlength="80" autocomplete="off" placeholder="Start typing your school name" value="' + esc(s.school) + '">' +
      '<datalist id="elh-schools"></datalist>' +
      '<div class="hint">Write your <b>school’s</b> name only — not your own name.</div>' +
      '<label for="gr">Grade &amp; track</label><select id="gr"><option value="">Choose your grade</option>' +
      GRADES.map(function (x) { return opt(x, s.grade); }).join('') + '</select>' +
      '<button class="link" id="codeLink" type="button">I have a class code from my teacher</button>' +
      '<div class="box" id="codeBox" style="display:none">' +
      '<label for="cc">Class code</label><input id="cc" maxlength="20" autocomplete="off" placeholder="e.g. RR-12ADV" value="' + esc(s.classCode) + '">' +
      '<div id="ccMsg"></div>' +
      '<div id="nameWrap" style="display:none"><label for="nm">Your full name</label>' +
      '<input id="nm" maxlength="60" autocomplete="name" value="' + esc(s.name) + '">' +
      '<div class="hint">Only your teacher can see your name.</div></div></div>' +
      '<button class="go" id="go" type="button" disabled>' + (t2 ? 'Continue to Term 2 →' : 'Start learning →') + '</button>' +
      '<div class="privacy">We save your emirate, school, grade and activity scores to improve this hub. ' +
      'We never ask for your name unless your teacher gave you a class code. You can change your details any time with the button at the bottom of the page.</div>' +
      '</div>';
    shadow.appendChild(back);
    var $ = function (id) { return shadow.getElementById ? shadow.getElementById(id) : back.querySelector('#' + id); };
    var codeOk = s.classCode ? { code: s.classCode, className: s.className } : null;

    function valid() {
      var base = $('em').value && $('sc').value.trim().length >= 3 && $('gr').value;
      var codeTyped = $('cc').value.trim();
      if (codeTyped && !(codeOk && codeOk.code === codeTyped.toUpperCase())) return false;
      if (codeOk && codeTyped && $('nm').value.trim().length < 3) return false;
      return !!base;
    }
    function refresh() { $('go').disabled = !valid(); }
    ['em', 'sc', 'gr', 'nm'].forEach(function (id) { $(id).addEventListener('input', refresh); $(id).addEventListener('change', refresh); });

    $('codeLink').onclick = function () { $('codeBox').style.display = 'block'; $('cc').focus(); };
    if (t2) $('codeBox').style.display = 'block';
    if (s.classCode) { $('codeBox').style.display = 'block'; $('nameWrap').style.display = 'block'; $('ccMsg').innerHTML = '<div class="ok">✓ ' + esc(s.className) + '</div>'; }

    var t;
    $('cc').addEventListener('input', function () {
      clearTimeout(t); codeOk = null; refresh();
      var code = $('cc').value.trim().toUpperCase();
      $('nameWrap').style.display = 'none';
      if (!code) { $('ccMsg').innerHTML = ''; return; }
      $('ccMsg').innerHTML = '<div class="hint">Checking…</div>';
      t = setTimeout(function () {
        fetch(API + '?action=checkcode&code=' + encodeURIComponent(code), { credentials: 'omit' })
          .then(function (r) { return r.json(); })
          .then(function (d) {
            if ($('cc').value.trim().toUpperCase() !== code) return;
            if (d.ok) {
              codeOk = { code: code, className: d.className };
              $('ccMsg').innerHTML = '<div class="ok">✓ ' + esc(d.className) + '</div>';
              $('nameWrap').style.display = 'block'; $('nm').focus();
            } else {
              $('ccMsg').innerHTML = '<div class="err">This code is not correct. Check with your teacher, or leave it empty.</div>';
            }
            refresh();
          })
          .catch(function () { $('ccMsg').innerHTML = '<div class="err">Could not check the code. Try again later.</div>'; });
      }, 600);
    });

    fetch(API + '?action=schools', { credentials: 'omit' }).then(function (r) { return r.json(); }).then(function (d) {
      var dl = $('elh-schools') || back.querySelector('#elh-schools');
      if (!d.ok || !dl) return;
      (d.schools || []).forEach(function (x) { var o = document.createElement('option'); o.value = x.name; dl.appendChild(o); });
    }).catch(function () {});

    $('go').onclick = function () {
      if (!valid()) return;
      var code = $('cc').value.trim().toUpperCase();
      var first = !student;
      student = {
        deviceId: (student && student.deviceId) || newId(),
        emirate: $('em').value,
        school: $('sc').value.trim().replace(/\s+/g, ' '),
        grade: $('gr').value,
        classCode: codeOk && code ? codeOk.code : '',
        className: codeOk && code ? codeOk.className : '',
        name: codeOk && code ? $('nm').value.trim().replace(/\s+/g, ' ') : '',
        term: TERM
      };
      save(student);
      back.remove();
      showPill();
      if (first) track('visit', document.title);
      else if (t2) { track('details', 'Term 2 details confirmed'); track('visit', document.title); }
      else track('details', 'Changed details');
      flush(false);
    };
    refresh();
    setTimeout(function () { $('em').focus(); }, 50);
  }

  function start() {
    if (student && student.term === TERM) { showPill(); track('visit', document.title); }
    else if (student) openForm('term2');
    else openForm();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
