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
    c.grammar.forEach(function (g) {
      if (g.levels) g.levels.forEach(function (_, i) { a.push({ id: c.id + ':grammar-' + g.id + '-L' + (i + 1), kind: 'grammar', name: g.title + ' · Level ' + (i + 1) }); });
      else a.push({ id: c.id + ':grammar-' + g.id, kind: 'grammar', name: g.title });
    });
    a.push({ id: c.id + ':grammar-maze', kind: 'grammar', name: c.maze.title });
    c.functional.forEach(function (f, i) { a.push({ id: c.id + ':fl-' + i, kind: 'fl', name: f.title }); });
    c.reading.forEach(function (r) { a.push({ id: c.id + ':reading-' + r.id, kind: 'reading', name: r.title }); });
    (c.summary || []).forEach(function (w) { a.push({ id: c.id + ':summary-' + w.id, kind: 'writing', name: w.title }); });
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
      { ic: '✍️', name: 'Writer', on: allDone(c, 'writing'), tip: 'Finish every summary and essay' },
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
    if (parts[0] === 'review') return reviewView(parts[1], parts[2]);
    var c = chapter(parts[0]);
    if (!c) return home();
    if (!parts[1]) return chapterHome(c);
    var view = parts[1], item = parts[2], extra = parts[3];
    var views = { summary: summaryView, check: checkView, vocab: vocabView, grammar: grammarView, fl: flView, reading: readingView, writing: writingView, maze: mazeView };
    (views[view] || chapterHome)(c, item, extra);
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
    if (window.T2_REVIEW && T2_REVIEW.length) {
      var rv = h('button', { class: 'card click', type: 'button' }, '<div class="ic">🔄</div><h3>Grammar from earlier</h3><p>' + esc(T2_REVIEW.map(function (x) { return x.title; }).join(' · ')) + '</p>');
      rv.onclick = function () { go('#review'); };
      g.appendChild(rv);
    }
    var n = store.data.mistakes.length;
    var mc = h('button', { class: 'card click', type: 'button' }, '<div class="ic">🔁</div><h3>Review my mistakes</h3><p>' +
      (n ? 'You have <b>' + n + '</b> question' + (n > 1 ? 's' : '') + ' to review. Answer them correctly to clear them.' : 'No mistakes saved yet. Wrong answers from any activity appear here.') + '</p>');
    mc.onclick = function () { go('#mistakes'); };
    g.appendChild(mc);
    if (SITE.bookletUrl) {
      var bk = h('a', { class: 'card click', href: SITE.bookletUrl, style: 'text-decoration:none' }, '<div class="ic">📘</div><h3>Activity booklet</h3><p>Extra activities for every lesson, in the same order as your lessons. Print it or save it as a PDF.</p>');
      g.appendChild(bk);
    }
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
      ['summary', '📝', 'Main ideas & summary', 'Exam Part A: find the main ideas, then summarise in 4–5 sentences.', null, 'summary'],
      ['writing', '✍️', 'Writing: 5-paragraph essays', c.writing.map(function (w) { return w.genre; }).join(' · '), null, 'essays'],
      ['maze/grammar', '🧭', 'Grammar MAZE', c.maze.title.replace(/^Grammar MAZE:\s*/, '') + ' · 8 minutes in Exam mode', c.id + ':grammar-maze'],
      ['check/after', '🏆', 'Final check', 'Do this at the end of the chapter and compare with your Start check.', c.id + ':check-after']
    ];
    var g = h('div', { class: 'grid' });
    sec.forEach(function (s) {
      var isDone = s[4] ? done(s[4]) : s[5] === 'summary' ? (c.summary || []).every(function (x) { return done(c.id + ':summary-' + x.id); }) : s[5] === 'essays' ? c.writing.every(function (x) { return done(c.id + ':writing-' + x.id); }) : allDone(c, s[5]);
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

  /* ---------- grammar (3 levels per topic) ---------- */
  var GLEVELS = ['Level 1 · Understand', 'Level 2 · Use', 'Level 3 · Exam challenge'];
  function grammarDone(prefix, g) {
    if (!g.levels) return done(prefix + g.id);
    return g.levels.every(function (_, i) { return done(prefix + g.id + '-L' + (i + 1)); });
  }
  function grammarTopic(container, g, prefix, lbl, chapterId, lvlItem, hashBase) {
    var r = h('div', { class: 'rule' }, '<span class="chip">' + esc(g.ref) + '</span><h3>' + esc(g.title) + '</h3><p>' + esc(g.rule) + '</p><b>Examples</b><ul>' + g.ex.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ul>');
    r.querySelector('b').after(T2.listenBtn(g.ex.join(' ')));
    container.appendChild(r);
    var levels = g.levels || [g.qs];
    var li = Math.max(0, Math.min(levels.length - 1, (+lvlItem || 1) - 1));
    if (levels.length > 1) {
      var lt = h('div', { class: 'tabs' });
      levels.forEach(function (_, i) {
        var id = prefix + g.id + '-L' + (i + 1);
        var b = h('button', { type: 'button', class: i === li ? 'on' : '' }, esc(GLEVELS[i]) + (done(id) ? ' ✔' : ''));
        b.onclick = function () { go(hashBase + '/' + (i + 1)); };
        lt.appendChild(b);
      });
      container.appendChild(lt);
    } else container.appendChild(h('h3', null, 'Practice'));
    var w = h('div'); container.appendChild(w);
    var qid = g.levels ? prefix + g.id + '-L' + (li + 1) : prefix + g.id;
    var l2 = lbl + (g.levels ? ' · Level ' + (li + 1) : '');
    T2.track('activity', l2);
    T2.quiz(w, { qs: levels[li], mode: 'practice', id: qid, label: l2, store: store, chapter: chapterId,
      onDone: function (sc, t) {
        if (li < levels.length - 1 && sc / t >= 0.6) {
          var nx = h('button', { class: 'btn', type: 'button', style: 'margin-top:10px' }, 'Next: ' + GLEVELS[li + 1] + ' →');
          nx.onclick = function () { go(hashBase + '/' + (li + 2)); };
          w.appendChild(nx);
        }
      } });
  }
  function grammarView(c, item, lvl) {
    app.appendChild(crumbs([['Term 2', '#'], [c.short, '#' + c.id], ['Grammar']]));
    app.appendChild(h('h2', null, '🧩 Grammar'));
    var tabs = h('div', { class: 'tabs' });
    var g = null;
    c.grammar.forEach(function (x) {
      if (x.id === item) g = x;
      var b = h('button', { type: 'button', class: x.id === item ? 'on' : '' }, esc(x.title) + (grammarDone(c.id + ':grammar-', x) ? ' ✔' : ''));
      b.onclick = function () { go('#' + c.id + '/grammar/' + x.id); };
      tabs.appendChild(b);
    });
    var mb = h('button', { type: 'button' }, '🧭 Grammar MAZE' + (done(c.id + ':grammar-maze') ? ' ✔' : ''));
    mb.onclick = function () { go('#' + c.id + '/maze/grammar'); };
    tabs.appendChild(mb);
    app.appendChild(tabs);
    if (!g) { app.appendChild(h('p', { class: 'small' }, 'Choose a grammar topic above. Each topic has 3 levels: <b>Understand</b>, <b>Use</b> and <b>Exam challenge</b>.')); return; }
    grammarTopic(app, g, c.id + ':grammar-', label(c, 'Grammar: ' + g.title), c.id, lvl, '#' + c.id + '/grammar/' + g.id);
  }

  /* ---------- grammar from earlier (review) ---------- */
  function reviewView(item, lvl) {
    var R = window.T2_REVIEW || [];
    app.appendChild(crumbs([['Term 2', '#'], ['Grammar from earlier']]));
    app.appendChild(h('h2', null, '🔄 Grammar from earlier'));
    app.appendChild(h('p', { class: 'small' }, 'Grammar you studied before that you still need this term and in the exam.'));
    var tabs = h('div', { class: 'tabs' }), g = null;
    R.forEach(function (x) {
      if (x.id === item) g = x;
      var b = h('button', { type: 'button', class: x.id === item ? 'on' : '' }, esc(x.title) + (grammarDone('review:', x) ? ' ✔' : ''));
      b.onclick = function () { go('#review/' + x.id); };
      tabs.appendChild(b);
    });
    app.appendChild(tabs);
    if (!g) return;
    grammarTopic(app, g, 'review:', 'T2 · Review · ' + g.title, 'review', lvl, '#review/' + g.id);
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

  /* ---------- shared: level picker, paragraph editor, models ---------- */
  var LEVELS = [
    { n: 1, name: 'Level 1 · Guided', desc: 'Sentence starters for every paragraph and a word bank.' },
    { n: 2, name: 'Level 2 · Supported', desc: 'A paragraph plan and useful linking words.' },
    { n: 3, name: 'Level 3 · Independent', desc: 'Just the task, like the real exam.' }
  ];
  var SUM_DESC = ['Sentence starters for each of your sentences.', 'Tips on how to build the summary.', 'Just the task, like the real exam.'];
  function levelPicker(cur, onPick, descs) {
    var g = h('div', { class: 'levels' });
    LEVELS.forEach(function (l, i) {
      var b = h('button', { type: 'button', class: cur === l.n ? 'on' : '' }, '<b>' + esc(l.name) + '</b><span>' + esc(descs ? descs[i] : l.desc) + '</span>');
      b.onclick = function () { onPick(l.n); };
      g.appendChild(b);
    });
    return g;
  }
  function vocabOf(c) { return c.vocab.words.map(function (w) { return w.w.replace(/\s*\(.*\)$/, ''); }); }
  function modelsBox(c, models, notes, paraLabels, openLevel) {
    var wrap = h('div', { class: 'card', style: 'margin:12px 0' }, '<h3>📖 Model answers at 3 levels</h3><div class="legend"><mark class="lk">linking words</mark> &nbsp; <mark class="vc">chapter vocabulary</mark></div>');
    var tabs = h('div', { class: 'tabs' }), body = h('div', { class: 'model' });
    function show(n) {
      tabs.querySelectorAll('button').forEach(function (b, i) { b.classList.toggle('on', i + 1 === n); });
      var paras = models[n - 1];
      body.innerHTML = paras.map(function (p, i) { return '<p>' + (paraLabels && paraLabels[i] ? '<span class="pl">' + esc(paraLabels[i]) + '</span>' : '') + T2.highlight(p, vocabOf(c)) + '</p>'; }).join('') +
        '<p class="small">' + paras.join(' ').split(/\s+/).length + ' words</p>';
      body.querySelector('p').prepend(T2.listenBtn(paras.join(' ')));
    }
    ['Level 1 model', 'Level 2 model', 'Level 3 model'].forEach(function (t, i) {
      var b = h('button', { type: 'button' }, t); b.onclick = function () { show(i + 1); }; tabs.appendChild(b);
    });
    wrap.appendChild(tabs); wrap.appendChild(body);
    if (notes && notes.length) wrap.appendChild(h('div', { class: 'better' }, '<b>What makes it better?</b><ul>' + notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>'));
    show(openLevel || 3);
    return wrap;
  }
  var NEXT_TIP = {
    1: 'To reach Level 2: write a clear thesis that mentions all 3 points, start each body paragraph with a topic sentence, and add one example to each paragraph.',
    2: 'To reach Level 3: vary your sentences (although…, not only… but also…), use more chapter vocabulary, and answer the opposite view in one paragraph.',
    3: 'Excellent! Keep checking spelling and punctuation, and try the task in Exam mode to practise your timing.'
  };

  /* ---------- writing: 5-paragraph essays ---------- */
  var PARA = ['Introduction', 'Body paragraph 1', 'Body paragraph 2', 'Body paragraph 3', 'Conclusion'];
  function writingView(c, item) {
    app.appendChild(crumbs([['Term 2', '#'], [c.short, '#' + c.id], ['Writing']]));
    app.appendChild(h('h2', null, '✍️ Writing (5-paragraph essays)'));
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
      app.appendChild(h('div', { class: 'box' }, '<b>Every essay has 5 paragraphs:</b> an introduction with a thesis statement, one body paragraph for each of the 3 prompts, and a conclusion. Use linking words to connect your ideas.'));
      var g = h('div', { class: 'grid' });
      c.writing.forEach(function (x) {
        var b = store.data.best[c.id + ':writing-' + x.id];
        var card = h('button', { class: 'card click', type: 'button' }, '<span class="chip">' + esc(x.genre) + '</span><h3>' + esc(x.title) + '</h3><p>' + x.minWords + '–' + x.maxWords + ' words · ' + x.minutes + ' min in Exam mode' + (b ? '<br><b>Your best: ' + b.s + ' / ' + b.t + '</b>' : '') + '</p>');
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
      var lvl = mode === 'exam' ? 3 : (store.data.levels && store.data.levels[id]) || 2;
      var top = h('div', { class: 'row', style: 'margin-bottom:10px' });
      top.appendChild(h('span', { class: 'chip' }, esc(w.genre)));
      top.appendChild(h('span', { class: 'spacer' }));
      top.appendChild(modeSwitch(draw));
      panel.appendChild(top);
      var task = h('div', { class: 'box' }, '<b>Topic</b><p style="margin:6px 0">' + esc(w.topic) + '</p><b>In your essay, write one paragraph about each of these:</b><ol class="prompts">' + w.prompts.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ol><p class="small" style="margin:8px 0 0">' + w.minWords + '–' + w.maxWords + ' words · 5 paragraphs</p>');
      panel.appendChild(task);
      if (w.chart) panel.appendChild(h('div', { class: 'chart' }, T2.barChart(w.chart)));
      if (mode === 'practice') {
        panel.appendChild(h('h3', null, 'Choose your level'));
        panel.appendChild(levelPicker(lvl, function (n) { store.data.levels = store.data.levels || {}; store.data.levels[id] = n; store.save(); draw(); }));
      }
      activeTimer = T2.timer({ minutes: mode === 'exam' ? w.minutes : 0, label: mode === 'exam' ? 'Exam mode · ' + w.minutes + ' minutes' : 'Practice mode · no time limit · time spent so far', onEnd: function () { finish(true); } });
      panel.appendChild(activeTimer.el);
      var lbl = label(c, 'Writing: ' + w.title + (mode === 'exam' ? ' (timed)' : ' (Level ' + lvl + ')'));
      T2.track('activity', lbl);
      if (lvl < 3) {
        panel.appendChild(h('div', { class: 'box' }, '<b>🎯 Writing your thesis statement</b><p style="margin:6px 0 0">' + esc(w.thesisTip) + '</p>' + (lvl === 1 ? '<p style="margin:6px 0 0"><i>Example: ' + esc(w.thesisExample) + '</i></p>' : '')));
        panel.appendChild(h('div', { class: 'box' }, '<b>🔗 Linking words to use</b><div class="bank" style="margin-top:6px">' + w.bank.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>'));
      }
      if (SITE.paperWriting) panel.appendChild(h('div', { class: 'note' }, '📝 In the real exam, you write the essay on paper. You can write on paper with the timer, or type here to practise.'));
      var boxes = [];
      var finished = false;
      if (lvl === 3) {
        boxes.push(T2.writingBox(panel, { id: id + ':all', store: store, min: w.minWords, max: w.maxWords, placeholder: 'Write your 5 paragraphs here. Leave an empty line between paragraphs.' }));
      } else {
        var counter = h('div', { class: 'wc' });
        PARA.forEach(function (pn, i) {
          var d = h('div', { class: 'para' });
          d.appendChild(h('label', null, esc(pn) + (i >= 1 && i <= 3 ? ': ' + esc(w.prompts[i - 1]) : '')));
          d.appendChild(h('p', { class: 'hint' }, esc(w.plan[i])));
          var starters = null;
          if (lvl === 1) { starters = h('div', { class: 'starters' }); d.appendChild(starters); }
          var b = T2.writingBox(d, { id: id + ':p' + i, store: store, placeholder: pn + '…' });
          b.el.addEventListener('input', total);
          if (starters) w.frame[i].forEach(function (s) {
            var sb = h('button', { type: 'button', title: 'Add to my paragraph' }, esc(s));
            sb.onclick = function () { b.el.value += (b.el.value && !/\s$/.test(b.el.value) ? ' ' : '') + s.replace(/…$/, '') + ' '; b.el.dispatchEvent(new Event('input')); b.el.focus(); };
            starters.appendChild(sb);
          });
          d.querySelector('.wc').style.display = 'none';
          boxes.push(b);
          panel.appendChild(d);
        });
        panel.appendChild(counter);
        function total() {
          var n = boxes.reduce(function (a, b) { return a + b.words(); }, 0);
          counter.textContent = 'Total: ' + n + ' words (aim for ' + w.minWords + '–' + w.maxWords + ')';
          counter.className = 'wc' + (n >= w.minWords && n <= w.maxWords ? ' ok' : '');
          return n;
        }
        total();
      }
      var after = h('div');
      var fin = h('button', { class: 'btn', type: 'button', style: 'margin-top:10px' }, "✔ I've finished: mark my writing");
      fin.onclick = function () { finish(false); };
      panel.appendChild(fin); panel.appendChild(after);
      function finish(timeUp) {
        if (finished) return; finished = true;
        if (activeTimer) activeTimer.stop();
        fin.remove();
        var n = boxes.reduce(function (a, b) { return a + b.words(); }, 0), mins = Math.round(activeTimer ? activeTimer.elapsed() / 60 : 0);
        if (timeUp) boxes.forEach(function (b) { b.lock(); });
        after.appendChild(h('div', { class: 'result' }, (timeUp ? '<b>⏰ Time is up!</b><br>' : '') + 'You wrote <b>' + n + ' words</b> in about <b>' + mins + ' min</b>. Now mark your writing, then compare it with the models.'));
        var lvlNote = h('div');
        after.appendChild(T2.rubricBox(function (t, max) {
          store.setBest(id, t, max);
          T2.track('score', label(c, 'Writing rubric: ' + w.title + ' (' + n + ' words' + (mode === 'exam' ? ', timed' : ', Level ' + lvl) + ')'), t, max);
          var near = T2.levelFromScore(t);
          lvlNote.innerHTML = '<div class="better"><b>Your writing is closest to the Level ' + near + ' model.</b> ' + esc(NEXT_TIP[near]) + '</div>';
          mb.replaceWith(mb = modelsBox(c, w.models, w.notes, PARA, near));
        }));
        after.appendChild(lvlNote);
        var mb = modelsBox(c, w.models, w.notes, PARA, 3);
        after.appendChild(mb);
        var copy = h('button', { class: 'btn ghost', type: 'button' }, '📋 Copy my writing');
        copy.onclick = function () { try { navigator.clipboard.writeText(boxes.map(function (b) { return b.text(); }).join('\n\n')); copy.textContent = 'Copied ✔'; } catch (e) {} };
        var again = h('button', { class: 'btn ghost', type: 'button' }, '↻ Start again');
        again.onclick = function () {
          if (!confirm('Clear your writing and start again?')) return;
          Object.keys(store.data.drafts).forEach(function (k) { if (k.indexOf(id + ':') === 0) delete store.data.drafts[k]; });
          store.save(); draw();
        };
        var row = h('div', { class: 'row' }); row.appendChild(copy); row.appendChild(again);
        after.appendChild(row);
      }
    }
    draw();
  }

  /* ---------- main ideas & summary (exam Part A) ---------- */
  function summaryView(c, item) {
    app.appendChild(crumbs([['Term 2', '#'], [c.short, '#' + c.id], ['Main ideas & summary']]));
    app.appendChild(h('h2', null, '📝 Main ideas & summary'));
    var s = null;
    var tabs = h('div', { class: 'tabs' });
    c.summary.forEach(function (x) {
      if (x.id === item) s = x;
      var b = h('button', { type: 'button', class: x.id === item ? 'on' : '' }, esc(x.title) + (done(c.id + ':summary-' + x.id) ? ' ✔' : ''));
      b.onclick = function () { go('#' + c.id + '/summary/' + x.id); };
      tabs.appendChild(b);
    });
    app.appendChild(tabs);
    if (!s) {
      app.appendChild(h('div', { class: 'box' }, 'This is like <b>Part A of the writing exam</b>. First you find the main idea of each paragraph. Then you write a summary of <b>4–5 sentences</b> in your own words. Suggested time in the exam: <b>25 minutes</b>.'));
      var g = h('div', { class: 'grid' });
      c.summary.forEach(function (x) {
        var card = h('button', { class: 'card click', type: 'button' }, '<span class="chip">' + esc(x.kind) + '</span><h3>' + esc(x.title) + '</h3><p>' + esc(x.task) + '</p>');
        card.onclick = function () { go('#' + c.id + '/summary/' + x.id); };
        g.appendChild(card);
      });
      app.appendChild(g);
      return;
    }
    var id = c.id + ':summary-' + s.id;
    var panel = h('div'); app.appendChild(panel);
    function draw() {
      panel.innerHTML = '';
      if (activeTimer) { activeTimer.remove(); activeTimer = null; }
      var lvl = mode === 'exam' ? 3 : (store.data.levels && store.data.levels[id]) || 2;
      var top = h('div', { class: 'row', style: 'margin-bottom:10px' });
      top.appendChild(h('span', { class: 'chip' }, esc(s.kind)));
      top.appendChild(h('span', { class: 'spacer' }));
      top.appendChild(modeSwitch(draw));
      panel.appendChild(top);
      activeTimer = T2.timer({ minutes: mode === 'exam' ? 25 : 0, label: mode === 'exam' ? 'Exam mode · 25 minutes' : 'Practice mode · no time limit · time spent so far', onEnd: function () { finish(true); } });
      panel.appendChild(activeTimer.el);
      var lbl = label(c, 'Summary: ' + s.title + (mode === 'exam' ? ' (timed)' : ' (Level ' + lvl + ')'));
      T2.track('activity', lbl);
      var pass = h('div', { class: 'passage' });
      var ht = h('h3', null, esc(s.title)); ht.appendChild(T2.listenBtn(s.text.join(' ')));
      pass.appendChild(ht);
      s.text.forEach(function (p, i) { pass.appendChild(h('p', null, '<span class="pn">[' + (i + 1) + ']</span>' + esc(p))); });
      panel.appendChild(pass);
      if (mode === 'practice') {
        panel.appendChild(h('h3', null, '<span class="step">Step 1</span>Find the main idea of each paragraph'));
        var qw = h('div'); panel.appendChild(qw);
        T2.quiz(qw, { qs: s.mainIdeas, mode: 'practice', id: id + '-ideas', label: label(c, 'Main ideas: ' + s.title), store: store, chapter: c.id });
        panel.appendChild(h('h3', null, '<span class="step">Step 2</span>Write your summary'));
        panel.appendChild(levelPicker(lvl, function (n) { store.data.levels = store.data.levels || {}; store.data.levels[id] = n; store.save(); draw(); }, SUM_DESC));
      }
      panel.appendChild(h('div', { class: 'box' }, '<b>Task</b><p style="margin:6px 0 0">' + esc(s.task) + '</p>'));
      if (lvl === 1) panel.appendChild(h('div', { class: 'box' }, '<b>Sentence starters</b><ol class="prompts">' + s.frame.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>'));
      if (lvl === 2) panel.appendChild(h('div', { class: 'box' }, '<b>How to write it</b><ul class="prompts">' + s.tips.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'));
      var box = T2.writingBox(panel, { id: id, store: store, min: s.minWords, max: s.maxWords, placeholder: 'Write 4–5 sentences in your own words…' });
      var after = h('div'), finished = false;
      var fin = h('button', { class: 'btn', type: 'button', style: 'margin-top:10px' }, "✔ I've finished: check my summary");
      fin.onclick = function () { finish(false); };
      panel.appendChild(fin); panel.appendChild(after);
      function finish(timeUp) {
        if (finished) return; finished = true;
        if (activeTimer) activeTimer.stop();
        fin.remove();
        if (timeUp) box.lock();
        var txt = box.text().trim(), sentences = (txt.match(/[^.!?]+[.!?]+/g) || []).length, n = box.words();
        after.appendChild(h('div', { class: 'result' }, (timeUp ? '<b>⏰ Time is up!</b><br>' : '') + 'You wrote <b>' + sentences + ' sentence' + (sentences === 1 ? '' : 's') + '</b> and <b>' + n + ' words</b>.' + (sentences && (sentences < 4 || sentences > 5) ? '<br><span class="small">Remember: the exam asks for 4–5 sentences.</span>' : '')));
        var cl = h('div', { class: 'card check', style: 'margin:12px 0' }, '<h3>✅ Self-check</h3>');
        var ticks = [];
        s.checklist.forEach(function (it) { var l = h('label', null, '<input type="checkbox"><span>' + esc(it) + '</span>'); ticks.push(l.querySelector('input')); cl.appendChild(l); });
        var save = h('button', { class: 'btn', type: 'button', style: 'margin-top:8px' }, 'Save my self-check');
        save.onclick = function () {
          var sc = ticks.filter(function (t) { return t.checked; }).length;
          store.setBest(id, sc, ticks.length);
          T2.track('score', label(c, 'Summary self-check: ' + s.title + ' (' + sentences + ' sentences)'), sc, ticks.length);
          save.textContent = 'Saved: ' + sc + ' / ' + ticks.length + ' ✔'; save.disabled = true;
        };
        cl.appendChild(save);
        after.appendChild(cl);
        after.appendChild(modelsBox(c, s.models.map(function (m) { return [m]; }), s.notes, null, 3));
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
        var b = h('button', { type: 'button', class: k === cur ? 'on' : '' }, esc(c ? c.short : k === 'review' ? 'Grammar from earlier' : 'Other') + ' (' + byCh[k].length + ')');
        b.onclick = function () { cur = k; draw(); };
        tabs.appendChild(b);
      });
      var list = byCh[cur];
      T2.track('activity', 'T2 · Review my mistakes');
      T2.quiz(panel, {
        qs: list.map(function (m) { return { q: m.q + (m.source ? '  (' + m.source.replace(/^T2 · (Ch\d|Review) · /, '') + ')' : ''), o: m.o, a: m.a, why: m.why }; }),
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
