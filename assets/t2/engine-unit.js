/* English Learning Hub · Term 2 unit site engine.
   Needs: engine-core.js, window.T2_SITE {key, grade, short, mocksUrl}, window.T2_CHAPTERS [...] */
(function () {
  'use strict';
  var T2 = window.T2, h = T2.h, esc = T2.esc;
  var SITE = window.T2_SITE, CH = window.T2_CHAPTERS;
  var store = T2.store(SITE.key);
  var app = document.getElementById('app');
  var mode = store.data.mode || 'practice';
  var activeTimer = null;

  /* ---------- activities in a chapter (for progress and badges) ---------- */
  function acts(c) {
    var a = [{ id: c.id + ':check-before', kind: 'check', name: 'Start check' }];
    c.vocab.sets.forEach(function (s, i) { a.push({ id: c.id + ':vocab-' + i, kind: 'vocab', name: s.title }); });
    a.push({ id: c.id + ':vocab-maze', kind: 'vocab', name: c.vocab.maze.title });
    c.grammar.forEach(function (g) { a.push({ id: c.id + ':grammar-' + g.id, kind: 'grammar', name: g.title }); });
    a.push({ id: c.id + ':grammar-maze', kind: 'grammar', name: c.maze.title });
    c.functional.forEach(function (f, i) { a.push({ id: c.id + ':fl-' + i, kind: 'fl', name: f.title }); });
    c.reading.forEach(function (r) { a.push({ id: c.id + ':reading-' + r.id, kind: 'reading', name: r.title }); });
    c.writing.forEach(function (w) { a.push({ id: c.id + ':writing-' + w.id, kind: 'writing', name: w.title }); });
    a.push({ id: c.id + ':check-after', kind: 'check', name: 'Final check' });
    return a;
  }
  function done(id) { return !!store.data.best[id]; }
  function progress(c) {
    var a = acts(c), d = a.filter(function (x) { return done(x.id); }).length;
    return { done: d, total: a.length, pct: Math.round(100 * d / a.length) };
  }
  function allDone(c, kind) { return acts(c).filter(function (x) { return x.kind === kind; }).every(function (x) { return done(x.id); }); }
  function badges(c) {
    var after = store.data.best[c.id + ':check-after'];
    return [
      { ic: '🚀', name: 'Starter', on: done(c.id + ':check-before'), tip: 'Do the Start check' },
      { ic: '📚', name: 'Word Wizard', on: allDone(c, 'vocab'), tip: 'Finish all vocabulary practice' },
      { ic: '🧩', name: 'Grammar Guru', on: allDone(c, 'grammar'), tip: 'Finish all grammar practice and the grammar MAZE' },
      { ic: '🔍', name: 'Super Reader', on: allDone(c, 'reading'), tip: 'Finish both reading texts' },
      { ic: '✍️', name: 'Writer', on: allDone(c, 'writing'), tip: 'Finish every writing task' },
      { ic: '🏆', name: 'Chapter Champion', on: !!(after && after.s / after.t >= 0.8), tip: 'Score 80% or more in the Final check' }
    ];
  }
  function badgeRow(c) {
    var r = h('div', { class: 'badges' });
    badges(c).forEach(function (b) {
      r.appendChild(h('div', { class: 'badge' + (b.on ? ' on' : ''), title: b.on ? 'Earned!' : b.tip }, '<b>' + b.ic + '</b>' + esc(b.name)));
    });
    return r;
  }
  function label(c, part) { return 'T2 · ' + c.id.replace('ch', 'Ch') + ' · ' + part; }

  /* ---------- routing ---------- */
  function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }
  addEventListener('hashchange', render);
  function clear() {
    T2.stopSpeech();
    if (activeTimer) { activeTimer.remove(); activeTimer = null; }
    app.innerHTML = '';
    scrollTo(0, 0);
  }
  function crumbs(parts) {
    var p = h('div', { class: 'crumbs' });
    parts.forEach(function (x, i) {
      if (i) p.appendChild(document.createTextNode(' › '));
      if (x[1]) { var b = h('button', { type: 'button' }, esc(x[0])); b.onclick = function () { go(x[1]); }; p.appendChild(b); }
      else p.appendChild(document.createTextNode(x[0]));
    });
    return p;
  }
  function chapter(id) { for (var i = 0; i < CH.length; i++) if (CH[i].id === id) return CH[i]; }

  function render() {
    clear();
    var parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    if (!parts.length) return home();
    if (parts[0] === 'mistakes') return mistakes();
    var c = chapter(parts[0]);
    if (!c) return home();
    if (!parts[1]) return chapterHome(c);
    var view = parts[1], item = parts[2];
    var views = { check: checkView, vocab: vocabView, grammar: grammarView, fl: flView, reading: readingView, writing: writingView, maze: mazeView };
    (views[view] || chapterHome)(c, item);
  }

  /* ---------- home ---------- */
  function home() {
    app.appendChild(h('h2', null, 'Term 2 practice'));
    app.appendChild(h('p', { class: 'small' }, 'Choose a chapter. Start with the <b>Start check</b>, practise each part, then do the <b>Final check</b> to see how much you improved. Your progress is saved on this device.'));
    var g = h('div', { class: 'grid' });
    CH.forEach(function (c) {
      var p = progress(c), earned = badges(c).filter(function (b) { return b.on; });
      var card = h('button', { class: 'card click', type: 'button' },
        '<div class="ic">' + c.icon + '</div><span class="chip">' + esc(c.weeks) + '</span><h3>' + esc(c.title) + '</h3><p>' + esc(c.intro) + '</p>' +
        '<div class="bar"><i style="width:' + p.pct + '%"></i></div><div class="small">' + p.done + ' of ' + p.total + ' activities · ' + p.pct + '%' +
        (earned.length ? ' · ' + earned.map(function (b) { return b.ic; }).join(' ') : '') + '</div>');
      card.onclick = function () { T2.track('activity', label(c, 'Chapter opened')); go('#' + c.id); };
      g.appendChild(card);
    });
    var n = store.data.mistakes.length;
    var mc = h('button', { class: 'card click', type: 'button' }, '<div class="ic">🔁</div><h3>Review my mistakes</h3><p>' +
      (n ? 'You have <b>' + n + '</b> question' + (n > 1 ? 's' : '') + ' to review. Answer them correctly to clear them.' : 'No mistakes saved yet. Wrong answers from any activity appear here.') + '</p>');
    mc.onclick = function () { go('#mistakes'); };
    g.appendChild(mc);
    if (SITE.mocksUrl) {
      var mk = h('a', { class: 'card click', href: SITE.mocksUrl, style: 'text-decoration:none' }, '<div class="ic">⏱️</div><h3>Timed mock exams</h3><p>Full reading (60 min) and writing (90 min) papers, just like the real exam.</p>');
      g.appendChild(mk);
    }
    app.appendChild(g);
    var how = h('details', null, '<summary>How Practice mode and Exam mode work</summary><p><b>Practice mode</b> shows the answer after each question and the clock counts up, so you can learn at your own speed.</p><p><b>Exam mode</b> gives you the real exam time for that part. The clock counts down, answers appear only at the end, and your work is checked automatically when the time is up.</p><p>Suggested exam times: one reading text 22 min · grammar MAZE 8 min · vocabulary MAZE 8 min · summary 25 min · essay or paragraph 30–35 min.</p>');
    app.appendChild(how);
  }

  /* ---------- chapter home ---------- */
  function chapterHome(c) {
    app.appendChild(crumbs([['Term 2', '#'], [c.short]]));
    app.appendChild(h('h2', null, c.icon + ' ' + esc(c.title)));
    var p = progress(c);
    app.appendChild(h('div', null, '<div class="bar"><i style="width:' + p.pct + '%"></i></div><div class="small">' + p.done + ' of ' + p.total + ' activities completed · ' + p.pct + '%</div>'));
    app.appendChild(badgeRow(c));
    var chk = store.data.checks[c.id] || {};
    if (chk.before && chk.after) app.appendChild(compareBox(chk));
    var sec = [
      ['check/before', '🚀', 'Start check', '6 quick questions to see what you already know.', c.id + ':check-before'],
      ['vocab', '📚', 'Vocabulary', c.vocab.words.length + ' key words with 🔊, practice sets and a vocabulary MAZE.', null, 'vocab'],
      ['grammar', '🧩', 'Grammar', c.grammar.map(function (g) { return g.title; }).join(' · '), null, 'grammar'],
      ['fl', '💬', 'Functional language', 'Useful phrases for speaking and writing.', c.id + ':fl-0'],
      ['reading', '🔍', 'Reading', c.reading.map(function (r) { return r.title; }).join(' · '), null, 'reading'],
      ['writing', '✍️', 'Writing', c.writing.map(function (w) { return w.genre; }).join(' · '), null, 'writing'],
      ['maze/grammar', '🧭', 'Grammar MAZE', c.maze.title.replace(/^Grammar MAZE:\s*/, '') + ' · 8 minutes in Exam mode', c.id + ':grammar-maze'],
      ['check/after', '🏆', 'Final check', 'Do this at the end of the chapter and compare with your Start check.', c.id + ':check-after']
    ];
    var g = h('div', { class: 'grid' });
    sec.forEach(function (s) {
      var isDone = s[4] ? done(s[4]) : allDone(c, s[5]);
      var card = h('button', { class: 'card click', type: 'button' }, '<div class="ic">' + s[1] + '</div><h3>' + esc(s[2]) + (isDone ? ' <span class="chip done">✔ done</span>' : '') + '</h3><p>' + esc(s[3]) + '</p>');
      card.onclick = function () { go('#' + c.id + '/' + s[0]); };
      g.appendChild(card);
    });
    app.appendChild(g);
  }
  function compareBox(chk) {
    var b = chk.before, a = chk.after, diff = a.s - b.s;
    return h('div', { class: 'card', style: 'margin:10px 0' }, '<h3>📈 Your improvement</h3><div class="compare"><div>Start check<b>' + b.s + ' / ' + b.t + '</b></div><div>Final check<b>' + a.s + ' / ' + a.t + '</b></div><div>Change<b>' + (diff > 0 ? '+' : '') + diff + '</b></div></div><p class="small" style="text-align:center">' +
      (diff > 0 ? 'Great progress! 💜' : diff === 0 ? 'Same score. Review your mistakes and try the Final check again.' : 'Review the chapter and your mistakes, then try again.') + '</p>');
  }

  /* ---------- mode switch ---------- */
  function modeSwitch(onChange) {
    var m = h('div', { class: 'mode', role: 'group', 'aria-label': 'Mode' });
    [['practice', 'Practice mode'], ['exam', '⏱ Exam mode']].forEach(function (x) {
      var b = h('button', { type: 'button', class: mode === x[0] ? 'on' : '' }, x[1]);
      b.onclick = function () { if (mode === x[0]) return; mode = x[0]; store.data.mode = mode; store.save(); onChange(); };
      m.appendChild(b);
    });
    return m;
  }

  /* ---------- before / after check ---------- */
  function checkView(c, which) {
    which = which === 'after' ? 'after' : 'before';
    app.appendChild(crumbs([['Term 2', '#'], [c.short, '#' + c.id], [which === 'before' ? 'Start check' : 'Final check']]));
    app.appendChild(h('h2', null, which === 'before' ? '🚀 Start check' : '🏆 Final check'));
    app.appendChild(h('p', { class: 'small' }, which === 'before'
      ? 'Answer without looking anything up. It is fine to get some wrong: this shows you where to start. Answers appear at the end.'
      : 'You have practised the chapter. Answer the same kind of questions again and compare your score with your Start check.'));
    var w = h('div'); app.appendChild(w);
    var id = c.id + ':check-' + which;
    T2.track('activity', label(c, which === 'before' ? 'Start check' : 'Final check'));
    T2.quiz(w, {
      qs: c.check, mode: 'exam', id: id, label: label(c, which === 'before' ? 'Start check' : 'Final check'), store: store, chapter: c.id, noMistakes: which === 'before',
      onDone: function (s, t) {
        store.data.checks[c.id] = store.data.checks[c.id] || {};
        store.data.checks[c.id][which] = { s: s, t: t }; store.save();
        var chk = store.data.checks[c.id];
        if (chk.before && chk.after) w.appendChild(compareBox(chk));
        var nx = h('button', { class: 'btn', type: 'button', style: 'margin-top:10px' }, which === 'before' ? 'Start the chapter →' : 'Back to the chapter');
        nx.onclick = function () { go('#' + c.id); };
        w.appendChild(nx);
      }
    });
  }

  /* ---------- vocabulary ---------- */
  function vocabView(c, item) {
    app.appendChild(crumbs([['Term 2', '#'], [c.short, '#' + c.id], ['Vocabulary']]));
    app.appendChild(h('h2', null, '📚 Vocabulary'));
    var tabs = h('div', { class: 'tabs' }), panel = h('div');
    var list = [['words', 'Word list']].concat(c.vocab.sets.map(function (s, i) { return ['set' + i, s.title]; })).concat([['maze', 'Vocabulary MAZE']]);
    item = item || 'words';
    list.forEach(function (x) {
      var id = x[0] === 'maze' ? c.id + ':vocab-maze' : x[0].indexOf('set') === 0 ? c.id + ':vocab-' + x[0].slice(3) : null;
      var b = h('button', { type: 'button', class: item === x[0] ? 'on' : '' }, esc(x[1]) + (id && done(id) ? ' ✔' : ''));
      b.onclick = function () { go('#' + c.id + '/vocab/' + x[0]); };
      tabs.appendChild(b);
    });
    app.appendChild(tabs); app.appendChild(panel);
    if (item === 'words') {
      panel.appendChild(h('p', { class: 'small' }, 'Tap 🔊 to hear each word and its example sentence.'));
      var ws = h('div', { class: 'words' });
      c.vocab.words.forEach(function (w) {
        var d = h('div', { class: 'word' }, '<span class="w">' + esc(w.w) + '</span><span class="p">' + esc(w.p) + '</span><div class="d">' + esc(w.d) + '</div><div class="e">' + esc(w.e) + '</div>');
        d.querySelector('.w').after(T2.listenBtn(w.w + '. ' + w.e));
        ws.appendChild(d);
      });
      panel.appendChild(ws);
      T2.track('activity', label(c, 'Word list'));
    } else if (item === 'maze') {
      mazeRunner(panel, c, c.vocab.maze, c.id + ':vocab-maze', 'Vocabulary MAZE', 8);
    } else {
      var i = +item.slice(3), set = c.vocab.sets[i];
      if (!set) return go('#' + c.id + '/vocab');
      panel.appendChild(h('h3', null, esc(set.title)));
      var w = h('div'); panel.appendChild(w);
      T2.track('activity', label(c, 'Vocabulary: ' + set.title));
      T2.quiz(w, { qs: set.qs, mode: 'practice', id: c.id + ':vocab-' + i, label: label(c, 'Vocabulary: ' + set.title), store: store, chapter: c.id });
    }
  }

  /* ---------- grammar ---------- */
  function grammarView(c, item) {
    app.appendChild(crumbs([['Term 2', '#'], [c.short, '#' + c.id], ['Grammar']]));
    app.appendChild(h('h2', null, '🧩 Grammar'));
    var tabs = h('div', { class: 'tabs' });
    var g = null;
    c.grammar.forEach(function (x) {
      if (x.id === item) g = x;
      var b = h('button', { type: 'button', class: x.id === item ? 'on' : '' }, esc(x.title) + (done(c.id + ':grammar-' + x.id) ? ' ✔' : ''));
      b.onclick = function () { go('#' + c.id + '/grammar/' + x.id); };
      tabs.appendChild(b);
    });
    var mb = h('button', { type: 'button' }, '🧭 Grammar MAZE' + (done(c.id + ':grammar-maze') ? ' ✔' : ''));
    mb.onclick = function () { go('#' + c.id + '/maze/grammar'); };
    tabs.appendChild(mb);
    app.appendChild(tabs);
    if (!g) { app.appendChild(h('p', { class: 'small' }, 'Choose a grammar topic above.')); return; }
    var r = h('div', { class: 'rule' }, '<span class="chip">' + esc(g.ref) + '</span><h3>' + esc(g.title) + '</h3><p>' + esc(g.rule) + '</p><b>Examples</b><ul>' + g.ex.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ul>');
    r.querySelector('b').after(T2.listenBtn(g.ex.join(' ')));
    app.appendChild(r);
    app.appendChild(h('h3', null, 'Practice'));
    var w = h('div'); app.appendChild(w);
    T2.track('activity', label(c, 'Grammar: ' + g.title));
    T2.quiz(w, { qs: g.qs, mode: 'practice', id: c.id + ':grammar-' + g.id, label: label(c, 'Grammar: ' + g.title), store: store, chapter: c.id });
  }

  /* ---------- functional language ---------- */
  function flView(c) {
    app.appendChild(crumbs([['Term 2', '#'], [c.short, '#' + c.id], ['Functional language']]));
    app.appendChild(h('h2', null, '💬 Functional language'));
    c.functional.forEach(function (f, i) {
      var r = h('div', { class: 'rule' }, '<h3>' + esc(f.title) + '</h3><ul>' + f.phrases.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>');
      r.querySelector('h3').appendChild(T2.listenBtn(f.phrases.join('. ')));
      app.appendChild(r);
      var w = h('div'); app.appendChild(w);
      T2.track('activity', label(c, 'Functional language'));
      T2.quiz(w, { qs: f.qs, mode: 'practice', id: c.id + ':fl-' + i, label: label(c, 'Functional language'), store: store, chapter: c.id });
    });
  }

  /* ---------- MAZE (grammar or vocabulary) ---------- */
  function mazeView(c) {
    app.appendChild(crumbs([['Term 2', '#'], [c.short, '#' + c.id], ['Grammar MAZE']]));
    app.appendChild(h('h2', null, '🧭 Grammar MAZE'));
    var p = h('div'); app.appendChild(p);
    mazeRunner(p, c, c.maze, c.id + ':grammar-maze', 'Grammar MAZE', c.maze.minutes || 8);
  }
  function mazeRunner(panel, c, maze, id, kind, minutes) {
    function draw() {
      panel.innerHTML = '';
      if (activeTimer) { activeTimer.remove(); activeTimer = null; }
      var top = h('div', { class: 'row', style: 'margin-bottom:10px' });
      top.appendChild(h('h3', { style: 'margin:0' }, esc(maze.title)));
      top.appendChild(h('span', { class: 'spacer' }));
      top.appendChild(modeSwitch(draw));
      panel.appendChild(top);
      panel.appendChild(h('p', { class: 'small' }, 'Choose the correct word or phrase for each gap.' + (mode === 'exam' ? ' You have <b>' + minutes + ' minutes</b>. Your answers are checked automatically when time is up.' : '')));
      var body = h('div');
      activeTimer = T2.timer({ minutes: mode === 'exam' ? minutes : 0, label: mode === 'exam' ? 'Exam mode · ' + minutes + ' minutes' : 'Practice mode · no time limit · time spent so far', onEnd: function () { m.finish(); } });
      panel.appendChild(activeTimer.el);
      panel.appendChild(body);
      var lbl = label(c, kind + (mode === 'exam' ? ' (timed)' : ''));
      T2.track('activity', lbl);
      var m = T2.maze(body, maze, { id: id, store: store, chapter: c.id, onDone: function () { if (activeTimer) activeTimer.stop(); } });
    }
    draw();
  }

  /* ---------- reading ---------- */
  function readingView(c, item) {
    app.appendChild(crumbs([['Term 2', '#'], [c.short, '#' + c.id], ['Reading']]));
    app.appendChild(h('h2', null, '🔍 Reading'));
    var r = null;
    var tabs = h('div', { class: 'tabs' });
    c.reading.forEach(function (x) {
      if (x.id === item) r = x;
      var b = h('button', { type: 'button', class: x.id === item ? 'on' : '' }, esc(x.title) + (done(c.id + ':reading-' + x.id) ? ' ✔' : ''));
      b.onclick = function () { go('#' + c.id + '/reading/' + x.id); };
      tabs.appendChild(b);
    });
    app.appendChild(tabs);
    if (!r) {
      var g = h('div', { class: 'grid' });
      c.reading.forEach(function (x) {
        var b = store.data.best[c.id + ':reading-' + x.id];
        var card = h('button', { class: 'card click', type: 'button' }, '<span class="chip">' + esc(x.type) + '</span><h3>' + esc(x.title) + '</h3><p>Skill: ' + esc(x.skill) + '<br>' + x.qs.length + ' questions · ' + x.minutes + ' min in Exam mode' + (b ? '<br><b>Best: ' + b.s + ' / ' + b.t + '</b>' : '') + '</p>');
        card.onclick = function () { go('#' + c.id + '/reading/' + x.id); };
        g.appendChild(card);
      });
      app.appendChild(g);
      return;
    }
    var panel = h('div'); app.appendChild(panel);
    function draw() {
      panel.innerHTML = '';
      if (activeTimer) { activeTimer.remove(); activeTimer = null; }
      var top = h('div', { class: 'row', style: 'margin-bottom:10px' });
      top.appendChild(h('span', { class: 'chip' }, esc(r.type)));
      top.appendChild(h('span', { class: 'chip' }, 'Skill: ' + esc(r.skill)));
      top.appendChild(h('span', { class: 'spacer' }));
      top.appendChild(modeSwitch(draw));
      panel.appendChild(top);
      activeTimer = T2.timer({ minutes: mode === 'exam' ? r.minutes : 0, label: mode === 'exam' ? 'Exam mode · ' + r.minutes + ' minutes for this text' : 'Practice mode · no time limit · time spent so far', onEnd: function () { quiz.finish(); } });
      panel.appendChild(activeTimer.el);
      var split = h('div', { class: 'split' });
      var pass = h('div', { class: 'passage' });
      var ht = h('h3', null, esc(r.title)); ht.appendChild(T2.listenBtn(r.title + '. ' + r.text.join(' ')));
      pass.appendChild(ht);
      r.text.forEach(function (p, i) { pass.appendChild(h('p', null, '<span class="pn">[' + (i + 1) + ']</span>' + esc(p))); });
      var qw = h('div');
      split.appendChild(pass); split.appendChild(qw);
      panel.appendChild(split);
      var lbl = label(c, 'Reading: ' + r.title + (mode === 'exam' ? ' (timed)' : ''));
      T2.track('activity', lbl);
      var quiz = T2.quiz(qw, { qs: r.qs, mode: mode, id: c.id + ':reading-' + r.id, label: lbl, store: store, chapter: c.id,
        onDone: function () { if (activeTimer) activeTimer.stop(); } });
    }
    draw();
  }

  /* ---------- writing ---------- */
  function writingView(c, item) {
    app.appendChild(crumbs([['Term 2', '#'], [c.short, '#' + c.id], ['Writing']]));
    app.appendChild(h('h2', null, '✍️ Writing'));
    var w = null;
    var tabs = h('div', { class: 'tabs' });
    c.writing.forEach(function (x) {
      if (x.id === item) w = x;
      var b = h('button', { type: 'button', class: x.id === item ? 'on' : '' }, esc(x.title) + (done(c.id + ':writing-' + x.id) ? ' ✔' : ''));
      b.onclick = function () { go('#' + c.id + '/writing/' + x.id); };
      tabs.appendChild(b);
    });
    app.appendChild(tabs);
    if (!w) {
      var g = h('div', { class: 'grid' });
      c.writing.forEach(function (x) {
        var card = h('button', { class: 'card click', type: 'button' }, '<span class="chip">' + esc(x.genre) + '</span><h3>' + esc(x.title) + '</h3><p>' + x.minWords + '–' + x.maxWords + ' words · ' + x.minutes + ' min in Exam mode</p>');
        card.onclick = function () { go('#' + c.id + '/writing/' + x.id); };
        g.appendChild(card);
      });
      app.appendChild(g);
      return;
    }
    var id = c.id + ':writing-' + w.id;
    var panel = h('div'); app.appendChild(panel);
    function draw() {
      panel.innerHTML = '';
      if (activeTimer) { activeTimer.remove(); activeTimer = null; }
      var top = h('div', { class: 'row', style: 'margin-bottom:10px' });
      top.appendChild(h('span', { class: 'chip' }, esc(w.genre)));
      top.appendChild(h('span', { class: 'spacer' }));
      top.appendChild(modeSwitch(draw));
      panel.appendChild(top);
      var finished = false;
      activeTimer = T2.timer({ minutes: mode === 'exam' ? w.minutes : 0, label: mode === 'exam' ? 'Exam mode · ' + w.minutes + ' minutes' : 'Practice mode · no time limit · time spent so far', onEnd: function () { finish(true); } });
      panel.appendChild(activeTimer.el);
      var lbl = label(c, 'Writing: ' + w.title + (mode === 'exam' ? ' (timed)' : ''));
      T2.track('activity', lbl);
      panel.appendChild(h('div', { class: 'box' }, '<b>Task</b><p style="margin:6px 0 0">' + esc(w.task) + '</p>'));
      if (w.source) {
        var src = h('div', { class: 'passage' }, '<h3>Text to summarise</h3><p>' + esc(w.source) + '</p>');
        src.querySelector('h3').appendChild(T2.listenBtn(w.source));
        panel.appendChild(src);
      }
      if (w.chart) panel.appendChild(h('div', { class: 'chart' }, T2.barChart(w.chart)));
      if (mode === 'practice') {
        panel.appendChild(h('details', null, '<summary>💡 Tips before you write</summary><ul>' + w.tips.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>'));
        if (w.qs && w.qs.length) {
          var qd = h('details', null, '<summary>🎯 Quick warm-up questions (' + w.qs.length + ')</summary>');
          var qw = h('div', { style: 'margin-top:10px' }); qd.appendChild(qw);
          T2.quiz(qw, { qs: w.qs, mode: 'practice', id: id + '-warmup', label: label(c, 'Writing warm-up: ' + w.title), store: store, chapter: c.id });
          panel.appendChild(qd);
        }
      }
      if (SITE.paperWriting) panel.appendChild(h('div', { class: 'note' }, '📝 In the real exam, you write this part on paper. You can write on paper with the timer, or type here to practise.'));
      var box = T2.writingBox(panel, { id: id, store: store, min: w.minWords, max: w.maxWords });
      var after = h('div');
      var fin = h('button', { class: 'btn', type: 'button', style: 'margin-top:10px' }, "✔ I've finished: show me the checklist and model");
      fin.onclick = function () { finish(false); };
      panel.appendChild(fin);
      panel.appendChild(after);
      function finish(timeUp) {
        if (finished) return; finished = true;
        if (activeTimer) activeTimer.stop();
        fin.remove();
        var n = box.words(), mins = Math.round(activeTimer ? activeTimer.elapsed() / 60 : 0);
        if (timeUp) box.lock();
        after.appendChild(h('div', { class: 'result' }, (timeUp ? '<b>⏰ Time is up!</b><br>' : '') + 'You wrote <b>' + n + ' words</b> in about <b>' + mins + ' min</b>. Now check your work.'));
        var cl = h('div', { class: 'card check', style: 'margin:12px 0' }, '<h3>✅ Self-check</h3><p class="small">Tick each point your writing includes. Be honest!</p>');
        var ticks = [];
        w.checklist.forEach(function (it) {
          var l = h('label', null, '<input type="checkbox"><span>' + esc(it) + '</span>');
          ticks.push(l.querySelector('input'));
          cl.appendChild(l);
        });
        var save = h('button', { class: 'btn', type: 'button', style: 'margin-top:8px' }, 'Save my self-check');
        save.onclick = function () {
          var s = ticks.filter(function (t) { return t.checked; }).length;
          store.setBest(id, s, ticks.length);
          T2.track('score', label(c, 'Writing self-check: ' + w.title + ' (' + n + ' words)'), s, ticks.length);
          save.textContent = 'Saved: ' + s + ' / ' + ticks.length + ' ✔'; save.disabled = true;
          model.open = true;
        };
        cl.appendChild(save);
        after.appendChild(cl);
        var model = h('details', null, '<summary>📖 Model answer</summary><p>' + esc(w.model) + '</p>');
        model.querySelector('summary').after(T2.listenBtn(w.model));
        after.appendChild(model);
        var copy = h('button', { class: 'btn ghost', type: 'button' }, '📋 Copy my writing');
        copy.onclick = function () { try { navigator.clipboard.writeText(box.text()); copy.textContent = 'Copied ✔'; } catch (e) {} };
        var again = h('button', { class: 'btn ghost', type: 'button' }, '↻ Start again');
        again.onclick = function () { if (confirm('Clear your text and start again?')) { store.data.drafts[id] = ''; store.save(); draw(); } };
        var row = h('div', { class: 'row' }); row.appendChild(copy); row.appendChild(again);
        after.appendChild(row);
      }
    }
    draw();
  }

  /* ---------- review my mistakes ---------- */
  function mistakes() {
    app.appendChild(crumbs([['Term 2', '#'], ['Review my mistakes']]));
    app.appendChild(h('h2', null, '🔁 Review my mistakes'));
    var ms = store.data.mistakes.slice();
    if (!ms.length) {
      app.appendChild(h('div', { class: 'card' }, '<p>🎉 Nothing to review! Questions you answer wrongly in any activity are saved here so you can practise them again.</p>'));
      return;
    }
    app.appendChild(h('p', { class: 'small' }, 'These are questions you answered wrongly. Get one right and it disappears from this list.'));
    var byCh = {};
    ms.forEach(function (m) { (byCh[m.chapter] = byCh[m.chapter] || []).push(m); });
    var tabs = h('div', { class: 'tabs' }), panel = h('div');
    var keys = Object.keys(byCh);
    var cur = keys[0];
    function draw() {
      tabs.innerHTML = ''; panel.innerHTML = '';
      keys.forEach(function (k) {
        var c = chapter(k);
        var b = h('button', { type: 'button', class: k === cur ? 'on' : '' }, esc(c ? c.short : 'Other') + ' (' + byCh[k].length + ')');
        b.onclick = function () { cur = k; draw(); };
        tabs.appendChild(b);
      });
      var list = byCh[cur];
      T2.track('activity', 'T2 · Review my mistakes');
      T2.quiz(panel, {
        qs: list.map(function (m) { return { q: m.q + (m.source ? '  (' + m.source.replace(/^T2 · Ch\d · /, '') + ')' : ''), o: m.o, a: m.a, why: m.why }; }),
        mode: 'practice', label: 'T2 · Review my mistakes', noRetry: true,
        onAnswer: function (i, ok) { if (ok) store.removeMistake(list[i].key); },
        onDone: function () {
          var b = h('button', { class: 'btn', type: 'button', style: 'margin-top:10px' }, 'Refresh my list');
          b.onclick = function () { render(); };
          panel.appendChild(b);
        }
      });
    }
    app.appendChild(tabs); app.appendChild(panel);
    draw();
  }

  render();
})();
