/* English Learning Hub · shared library engine (Term 2 style)
   Reads window.LIB = {key, title, intro, sections:[{id, title, icon, intro, blocks:[…]}]}
   Block types: lesson{html} · table{head,rows} · phrases{groups:[{title,items}]} · quiz{id,title,qs}
                maze{id,maze} · dictation{id,title,items} · write{id,title,source,task,min,max,checklist,models[{label,text}]} */
(function () {
  var L = window.LIB, h = T2.h, esc = T2.esc;
  var app = document.getElementById('app');
  var store = T2.store(L.key);
  window.HUB_MANUAL_SCORES = true;
  var XB = T2.libBlocks || {};
  /* shared points & streak across all libraries */
  var PK = 'lib_points_v1', P = {};
  try { P = JSON.parse(localStorage.getItem(PK) || '{}') || {}; } catch (e) {}
  P.pts = P.pts || 0; P.days = P.days || {};
  function today() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function streak() { var n = 0, d = new Date(); while (P.days[d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate()]) { n++; d.setDate(d.getDate() - 1); } return n; }
  function addPoints(n) { P.pts += n; P.days[today()] = 1; try { localStorage.setItem(PK, JSON.stringify(P)); } catch (e) {} var el = document.getElementById('libPts'); if (el) el.innerHTML = ptsHtml(); }
  function ptsHtml() { var s = streak(); return '⭐ <b>' + P.pts + '</b> points' + (s ? ' · 🔥 <b>' + s + '</b>-day streak' : '') ; }
  try { T2.rate = localStorage.getItem('lib_slow') === '1' ? 0.7 : 0.92; } catch (e) {}
  function topBar() {
    var bar = h('div', { class: 'lib-top' }, '<span id="libPts">' + ptsHtml() + '</span>');
    if (T2.canListen) {
      var lab = h('label', { class: 'small' }, '<input type="checkbox"' + (T2.rate < 0.8 ? ' checked' : '') + '> 🐢 Slower audio');
      lab.querySelector('input').onchange = function (e) { T2.rate = e.target.checked ? 0.7 : 0.92; try { localStorage.setItem('lib_slow', e.target.checked ? '1' : '0'); } catch (x) {} };
      bar.appendChild(lab);
    }
    return bar;
  }
  function ctxFor(sec, b, id) {
    return {
      store: store,
      points: addPoints,
      done: function (sc, tot) {
        var first = !store.data.best[id];
        store.setBest(id, sc, tot);
        addPoints((first ? 10 : 2) + Math.round(10 * sc / Math.max(1, tot)));
        T2.track('score', L.title + ' · ' + (b.title || b.type), sc, tot);
      }
    };
  }

  function acts(sec) {
    var a = [];
    sec.blocks.forEach(function (b) { if (/^(quiz|maze|dictation|write)$/.test(b.type) || (XB[b.type] && !/^(weakspots|wordlist)$/.test(b.type))) a.push(sec.id + ':' + b.id); });
    return a;
  }
  function done(id) { return !!store.data.best[id] || !!store.data.ticks[id]; }
  function prog(sec) {
    var a = acts(sec), d = a.filter(done).length;
    return { done: d, total: a.length, pct: a.length ? Math.round(100 * d / a.length) : 0 };
  }
  function allProg() {
    var d = 0, t = 0;
    L.sections.forEach(function (s) { var p = prog(s); d += p.done; t += p.total; });
    return { done: d, total: t, pct: t ? Math.round(100 * d / t) : 0 };
  }
  function go(hash) { location.hash = hash; }
  function crumbs(parts) {
    var c = h('div', { class: 'crumbs' });
    parts.forEach(function (p, i) {
      if (i) c.appendChild(document.createTextNode(' › '));
      if (p[1] != null) { var b = h('button', { type: 'button' }, esc(p[0])); b.onclick = function () { go(p[1]); }; c.appendChild(b); }
      else c.appendChild(document.createTextNode(p[0]));
    });
    return c;
  }

  function home() {
    var p = allProg();
    app.appendChild(topBar());
    app.appendChild(h('h2', null, esc(L.title)));
    app.appendChild(h('p', null, L.intro));
    app.appendChild(h('div', null, '<div class="bar"><i style="width:' + p.pct + '%"></i></div><div class="small">' + p.done + ' of ' + p.total + ' activities completed · ' + p.pct + '% · Your progress is saved on this device.</div>'));
    var earned = L.sections.filter(function (s) { var q = prog(s); return q.total && q.done === q.total; });
    if (earned.length) app.appendChild(h('div', { class: 'small', style: 'margin:6px 0 4px' }, '🏅 Badges earned: ' + earned.map(function (s) { return s.icon + ' ' + esc(s.title); }).join(' · ')));
    var g = h('div', { class: 'grid', style: 'margin-top:12px' });
    L.sections.forEach(function (s) {
      var q = prog(s);
      var card = h('button', { class: 'card click', type: 'button' },
        '<div class="ic">' + s.icon + '</div>' + (q.total && q.done === q.total ? '<span class="chip done">Badge earned 🏅</span>' : '') +
        '<h3>' + esc(s.title) + '</h3><p>' + esc(s.intro) + '</p>' +
        (q.total ? '<div class="bar"><i style="width:' + q.pct + '%"></i></div><div class="small">' + q.done + ' of ' + q.total + ' activities</div>' : ''));
      card.onclick = function () { T2.track('activity', L.title + ' · ' + s.title); go('#' + s.id); };
      g.appendChild(card);
    });
    app.appendChild(g);
  }

  function norm(s) { return String(s).toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim(); }

  function block(sec, b, wrap) {
    var id = sec.id + ':' + b.id;
    var box = h('section', { class: 'card', style: 'margin:14px 0' });
    if (b.title) box.appendChild(h('h3', null, esc(b.title)));
    if (XB[b.type]) {
      if (b.intro && !/^(paraphrase|checker|record)$/.test(b.type)) box.appendChild(h('p', { class: 'small' }, b.intro));
      XB[b.type](box, b, id, ctxFor(sec, b, id));
    } else if (b.type === 'lesson') {
      box.appendChild(h('div', { class: 'lesson' }, b.html));
      if (b.listen) box.appendChild(T2.listenBtn(b.listen));
    } else if (b.type === 'table') {
      var t = '<div style="overflow-x:auto"><table class="lib-t"><thead><tr>' + b.head.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        b.rows.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
      box.appendChild(h('div', null, t));
    } else if (b.type === 'phrases') {
      b.groups.forEach(function (g) {
        box.appendChild(h('h4', { style: 'margin:12px 0 6px;color:var(--plum-d)' }, esc(g.title)));
        var ul = h('ul', { class: 'lib-ph' });
        g.items.forEach(function (it) {
          var li = h('li', null, '<span>' + esc(it) + '</span>');
          li.appendChild(T2.listenBtn(it.replace(/…/g, '')));
          ul.appendChild(li);
        });
        box.appendChild(ul);
      });
    } else if (b.type === 'quiz') {
      if (b.intro) box.appendChild(h('p', { class: 'small' }, b.intro));
      var qw = h('div'); box.appendChild(qw);
      T2.quiz(qw, { qs: b.qs, mode: 'practice', id: id, label: L.title + ' · ' + b.title, store: store, chapter: sec.title, source: b.title,
        onDone: function (s, t) { ctxFor(sec, b, id).done(s, t); } });
    } else if (b.type === 'maze') {
      var mw = h('div'); box.appendChild(mw);
      T2.maze(mw, b.maze, { id: id, onDone: function (s, t) { ctxFor(sec, b, id).done(s, t); } });
    } else if (b.type === 'dictation') {
      box.appendChild(h('p', { class: 'small' }, b.intro || 'Press 🔊 Listen, then type exactly what you hear. You can listen as many times as you need.'));
      var inputs = [];
      b.items.forEach(function (sent, i) {
        var row = h('div', { class: 'q' });
        row.appendChild(h('div', { class: 'qt' }, '<span class="n">' + (i + 1) + '.</span>'));
        row.appendChild(T2.listenBtn(sent));
        var inp = h('input', { type: 'text', class: 'lib-in', 'aria-label': 'Sentence ' + (i + 1), autocomplete: 'off', spellcheck: 'false' });
        row.appendChild(inp);
        var fb = h('div'); row.appendChild(fb);
        inputs.push({ inp: inp, fb: fb, s: sent });
        box.appendChild(row);
      });
      if (!T2.canListen) box.appendChild(h('div', { class: 'note' }, 'Your browser cannot read aloud. Try Chrome, Edge or Safari.'));
      var chk = h('button', { class: 'btn', type: 'button' }, 'Check my answers');
      chk.onclick = function () {
        var sc = 0;
        inputs.forEach(function (x) {
          var ok = norm(x.inp.value) === norm(x.s);
          if (ok) sc++;
          x.fb.innerHTML = ok ? '<div class="why ok">✔ Correct!</div>' : '<div class="why no">✘ The sentence was: <b>' + esc(x.s) + '</b></div>';
        });
        ctxFor(sec, b, id).done(sc, inputs.length);
        chk.textContent = 'Check again';
        var r = box.querySelector('.result'); if (r) r.remove();
        box.appendChild(h('div', { class: 'result' }, '<b>' + sc + ' / ' + inputs.length + '</b> · ' + T2.praise(sc, inputs.length)));
      };
      box.appendChild(chk);
    } else if (b.type === 'write') {
      if (b.source) { box.appendChild(h('div', { class: 'passage' }, b.source.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join(''))); }
      box.appendChild(h('p', null, '<b>Task:</b> ' + esc(b.task)));
      if (b.tips) box.appendChild(h('div', { class: 'note' }, '<b>Tips:</b> ' + b.tips));
      T2.writingBox(box, { id: id, store: store, min: b.min, max: b.max });
      var cl = h('div', { style: 'margin-top:10px' }, '<b>Check your work:</b>');
      (b.checklist || []).forEach(function (c) { cl.appendChild(h('label', { style: 'display:block;margin:4px 0' }, '<input type="checkbox"> ' + esc(c))); });
      box.appendChild(cl);
      var fin = h('button', { class: 'btn', type: 'button', style: 'margin-top:10px' }, 'I\'ve finished – show the models');
      var mbox = h('div');
      fin.onclick = function () {
        if (!store.data.ticks[id]) addPoints(10);
        store.data.ticks[id] = 1; store.save();
        T2.track('activity', L.title + ' · ' + b.title + ' (finished)');
        mbox.innerHTML = '';
        (b.models || []).forEach(function (m) {
          var d = h('div', { class: 'card', style: 'margin-top:10px;background:var(--lilac)' }, '<h4 style="margin:0 0 6px">' + esc(m.label) + '</h4>' +
            m.text.split('\n\n').map(function (p) { return '<p>' + T2.highlight(p, []) + '</p>'; }).join('') + (m.note ? '<p class="small"><b>Why it works:</b> ' + esc(m.note) + '</p>' : ''));
          mbox.appendChild(d);
        });
      };
      box.appendChild(fin); box.appendChild(mbox);
    }
    wrap.appendChild(box);
  }

  function section(sec) {
    app.appendChild(topBar());
    app.appendChild(crumbs([[L.title, '#'], [sec.title]]));
    app.appendChild(h('h2', null, sec.icon + ' ' + esc(sec.title)));
    var p = prog(sec);
    if (p.total) app.appendChild(h('div', null, '<div class="bar"><i style="width:' + p.pct + '%"></i></div><div class="small">' + p.done + ' of ' + p.total + ' activities completed · finish them all to earn the badge 🏅</div>'));
    app.appendChild(h('p', null, esc(sec.intro)));
    sec.blocks.forEach(function (b) { block(sec, b, app); });
    var i = L.sections.indexOf(sec), nav = h('div', { style: 'display:flex;gap:10px;flex-wrap:wrap;margin-top:18px' });
    var back = h('button', { class: 'btn ghost', type: 'button' }, '← All sections'); back.onclick = function () { go('#'); }; nav.appendChild(back);
    if (L.sections[i + 1]) { var nx = h('button', { class: 'btn', type: 'button' }, 'Next: ' + esc(L.sections[i + 1].title) + ' →'); nx.onclick = function () { go('#' + L.sections[i + 1].id); }; nav.appendChild(nx); }
    app.appendChild(nav);
  }

  function route() {
    T2.stopSpeech();
    app.innerHTML = '';
    var id = location.hash.replace(/^#/, '');
    var sec = L.sections.filter(function (s) { return s.id === id; })[0];
    if (sec) section(sec); else home();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  route();
})();
