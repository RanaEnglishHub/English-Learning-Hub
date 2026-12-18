/* English Learning Hub · interactive tools for the shared libraries
   Registers extra block types for engine-library.js:
   paraphrase · mainidea · summarycheck · drill · weakspots · essaymark · checker · errorhunt
   dialogue · record · pronounce · flashcards · wordchallenge · wordlist */
(function () {
  var h = T2.h, esc = T2.esc;
  var B = T2.libBlocks = T2.libBlocks || {};
  var STOP = 'a an the is are was were be been to of in on at for and or but so it its this that these those with as by from i you he she we they my your our their his her them us me do does did not no can will would should could has have had very more most than then there here also just'.split(' ');
  function words(s) { return (String(s).toLowerCase().match(/[a-z']+/g) || []); }
  function contentWords(s) { return words(s).filter(function (w) { return STOP.indexOf(w) < 0 && w.length > 2; }); }
  function sentences(s) { return String(s).split(/(?<=[.!?])\s+/).map(function (x) { return x.trim(); }).filter(function (x) { return /[a-z]/i.test(x); }); }
  function chains(src, n) { var w = words(src), set = {}; for (var i = 0; i + n <= w.length; i++) set[w.slice(i, i + n).join(' ')] = 1; return set; }
  /* highlight runs of 3+ words copied from the source */
  function copiedMarkup(text, src) {
    var set = chains(src, 3), toks = String(text).split(/(\s+)/), wl = [], idx = [];
    toks.forEach(function (t, i) { if (/\S/.test(t)) { wl.push(t.toLowerCase().replace(/[^a-z']/g, '')); idx.push(i); } });
    var mark = new Array(wl.length).fill(false);
    for (var i = 0; i + 3 <= wl.length; i++) if (set[wl.slice(i, i + 3).join(' ')]) { mark[i] = mark[i + 1] = mark[i + 2] = true; }
    var copied = mark.filter(Boolean).length;
    mark.forEach(function (m, k) { toks[idx[k]] = m ? '<mark class="cp">' + esc(toks[idx[k]]) + '</mark>' : esc(toks[idx[k]]); });
    toks = toks.map(function (t, i) { return idx.indexOf(i) < 0 ? esc(t) : t; });
    return { html: toks.join(''), pct: wl.length ? Math.round(100 * copied / wl.length) : 0, n: wl.length };
  }
  T2.libCopied = copiedMarkup;

  /* ---------- paraphrase gym ---------- */
  B.paraphrase = function (box, b, id, ctx) {
    box.appendChild(h('p', { class: 'small' }, b.intro || 'Rewrite the sentence in your own words. Words copied in a row from the original turn <mark class="cp">yellow</mark>. Aim for under 30% copied, with the same meaning.'));
    b.items.forEach(function (it, i) {
      var q = h('div', { class: 'q' });
      q.appendChild(h('div', { class: 'qt' }, '<span class="n">' + (i + 1) + '.</span>' + esc(it.o)));
      if (it.hint) q.appendChild(h('div', { class: 'small' }, '💡 Try: ' + esc(it.hint)));
      var ta = h('textarea', { rows: '2', placeholder: 'Your paraphrase…' });
      ta.value = ctx.store.data.drafts[id + i] || '';
      var out = h('div', { class: 'lib-live' });
      function upd() {
        ctx.store.data.drafts[id + i] = ta.value; ctx.store.save();
        if (!ta.value.trim()) { out.innerHTML = ''; return; }
        var r = copiedMarkup(ta.value, it.o);
        var lvl = r.pct <= 30 ? ['ok', '✔ Great: mostly your own words'] : r.pct <= 60 ? ['warn', '⚠ Change a few more words or the structure'] : ['bad', '✘ Too close to the original'];
        out.innerHTML = '<div class="lib-meter ' + lvl[0] + '"><i style="width:' + Math.min(100, r.pct) + '%"></i></div><div class="small">' + r.pct + '% copied · ' + lvl[1] + '</div><div class="lib-echo">' + r.html + '</div>';
      }
      ta.addEventListener('input', upd); upd();
      var show = h('button', { class: 'btn ghost', type: 'button' }, 'Show model answers');
      var m = h('div');
      show.onclick = function () {
        m.innerHTML = '<div class="why ok">' + it.models.map(function (x) { return '• ' + esc(x); }).join('<br>') + '<br><span class="small">Check: same meaning? same key facts (names, numbers)? different words and structure?</span></div>';
        ctx.done(1, 1);
      };
      q.appendChild(ta); q.appendChild(out); q.appendChild(show); q.appendChild(m);
      box.appendChild(q);
    });
  };

  /* ---------- main-idea finder ---------- */
  B.mainidea = function (box, b, id, ctx) {
    box.appendChild(h('p', { class: 'small' }, 'Click the sentence that gives the MAIN idea of each paragraph.'));
    var got = 0, answered = 0;
    b.paras.forEach(function (p, pi) {
      var wrap = h('div', { class: 'q' }), fb = h('div');
      wrap.appendChild(h('div', { class: 'qt' }, '<span class="n">' + (pi + 1) + '.</span>' + esc(p.title || 'Paragraph ' + (pi + 1))));
      var para = h('p', { class: 'lib-para' }), done = false;
      p.s.forEach(function (s, si) {
        var sp = h('span', { class: 'lib-sent', tabindex: '0', role: 'button' }, esc(s) + ' ');
        function pick() {
          if (done) return; done = true; answered++;
          var ok = si === p.main; if (ok) got++;
          sp.classList.add(ok ? 'ok' : 'no');
          para.children[p.main].classList.add('ok');
          fb.innerHTML = '<div class="why ' + (ok ? 'ok' : 'no') + '">' + (ok ? '✔ Yes! ' : '✘ Not quite. The main idea is highlighted in green. ') + esc(p.why || '') + '</div>';
          if (answered === b.paras.length) ctx.done(got, b.paras.length);
        }
        sp.onclick = pick; sp.onkeydown = function (e) { if (e.key === 'Enter') pick(); };
        para.appendChild(sp);
      });
      wrap.appendChild(para); wrap.appendChild(fb); box.appendChild(wrap);
    });
  };

  /* ---------- summary checker ---------- */
  B.summarycheck = function (box, b, id, ctx) {
    var src = b.source.join(' ');
    box.appendChild(h('div', { class: 'passage' }, b.source.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('')));
    box.appendChild(h('p', null, '<b>Task:</b> ' + esc(b.task)));
    var ta = h('textarea', { rows: '6', placeholder: 'Write your summary here…' });
    ta.value = ctx.store.data.drafts[id] || '';
    var out = h('div', { class: 'lib-live' });
    function check() {
      var t = ta.value; ctx.store.data.drafts[id] = t; ctx.store.save();
      if (!t.trim()) { out.innerHTML = '<div class="small">The checker updates as you type.</div>'; return; }
      var ss = sentences(t).length, ww = words(t).length, r = copiedMarkup(t, src);
      var rows = [
        [ss >= (b.minS || 4) && ss <= (b.maxS || 5), 'Sentences: ' + ss + ' (aim for ' + (b.minS || 4) + '–' + (b.maxS || 5) + ')'],
        [ww >= (b.minW || 40) && ww <= (b.maxW || 90), 'Words: ' + ww + ' (aim for ' + (b.minW || 40) + '–' + (b.maxW || 90) + ')'],
        [!/\b(i think|i believe|in my opinion|i feel|i agree|i disagree)\b/i.test(t), 'No personal opinion'],
        [!/\d/.test(t), 'No numbers or statistics'],
        [!/\b(for example|for instance|such as)\b/i.test(t), 'No examples'],
        [!/["“”]/.test(t), 'No quotations'],
        [r.pct <= 35, 'Own words: ' + r.pct + '% copied in a row (aim for under 35%)'],
        [/^(the (text|article|writer|passage)|according to)/i.test(t.trim()), 'Starts by naming the text (The text explains…)']
      ];
      var okN = rows.filter(function (x) { return x[0]; }).length;
      out.innerHTML = '<div class="lib-checks">' + rows.map(function (x) { return '<div class="' + (x[0] ? 'ok' : 'no') + '">' + (x[0] ? '✔ ' : '✘ ') + esc(x[1]) + '</div>'; }).join('') + '</div>' +
        '<div class="small"><b>' + okN + ' / ' + rows.length + '</b> checks passed. Copied phrases are highlighted below:</div><div class="lib-echo">' + r.html + '</div>';
      return okN;
    }
    ta.addEventListener('input', check); check();
    var fin = h('button', { class: 'btn', type: 'button' }, 'I\'ve finished – show model summaries');
    var m = h('div');
    fin.onclick = function () {
      var n = check() || 0; ctx.done(n, 8);
      m.innerHTML = b.models.map(function (x) { return '<div class="card" style="margin-top:10px;background:var(--lilac)"><h4 style="margin:0 0 6px">' + esc(x.label) + '</h4><p>' + esc(x.text) + '</p>' + (x.note ? '<p class="small">' + esc(x.note) + '</p>' : '') + '</div>'; }).join('');
    };
    box.appendChild(ta); box.appendChild(out); box.appendChild(fin); box.appendChild(m);
  };

  /* ---------- timed drill with why-each-option-is-wrong + weak-spot tracking ---------- */
  function tagStats(store) { store.data.tags = store.data.tags || {}; return store.data.tags; }
  B.drill = function (box, b, id, ctx) {
    var start = h('div', null, '<p class="small">' + b.qs.length + ' questions · ' + b.minutes + ' minute' + (b.minutes > 1 ? 's' : '') + '. After each answer you\'ll see why <b>every</b> option is right or wrong.</p>');
    var go = h('button', { class: 'btn', type: 'button' }, '▶ Start the drill');
    start.appendChild(go); box.appendChild(start);
    go.onclick = function () {
      start.remove();
      if (b.text) box.appendChild(h('div', { class: 'passage' }, b.text.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('')));
      var clock = h('div', { class: 'lib-clock' }); box.appendChild(clock);
      var left = b.minutes * 60, iv, score = 0, n = 0, over = false;
      function tick() { clock.textContent = '⏱ ' + T2.fmt(Math.max(0, left)); if (left-- <= 0) end(true); }
      iv = setInterval(tick, 1000); tick();
      var stats = tagStats(ctx.store);
      b.qs.forEach(function (q, i) {
        var qb = h('div', { class: 'q' });
        qb.appendChild(h('div', { class: 'qt' }, '<span class="n">' + (i + 1) + '.</span>' + esc(q.q) + (q.tag ? ' <span class="chip">' + esc(q.tag) + '</span>' : '')));
        var ops = h('div', { class: 'opts' }), fb = h('div'), ord = T2.order(q, i, T2.hashStr(id));
        ord.forEach(function (j, pos) {
          var bt = h('button', { class: 'opt', type: 'button' }, '<span class="k">' + T2.letters[pos] + '</span>' + esc(q.o[j]));
          bt.onclick = function () {
            if (qb.dataset.done || over) return; qb.dataset.done = 1; n++;
            var ok = j === q.a; if (ok) score++;
            var tg = q.tag || 'other'; stats[tg] = stats[tg] || { c: 0, t: 0 }; stats[tg].t++; if (ok) stats[tg].c++; ctx.store.save();
            ops.querySelectorAll('.opt').forEach(function (x, p2) { x.classList.add(ord[p2] === q.a ? 'right' : (x === bt ? 'wrong' : 'dim')); });
            fb.innerHTML = '<div class="why ' + (ok ? 'ok' : 'no') + '">' + ord.map(function (k, p2) { return '<div><b>' + T2.letters[p2] + ')</b> ' + (k === q.a ? '✔ ' : '✘ ') + esc((q.why || [])[k] || '') + '</div>'; }).join('') + '</div>';
            if (n === b.qs.length) end(false);
          };
          ops.appendChild(bt);
        });
        qb.appendChild(ops); qb.appendChild(fb); box.appendChild(qb);
      });
      function end(timeUp) {
        if (over) return; over = true; clearInterval(iv);
        clock.textContent = timeUp ? '⏱ Time is up!' : '✔ Finished with ' + T2.fmt(Math.max(0, left + 1)) + ' left';
        box.appendChild(h('div', { class: 'result' }, '<b>' + score + ' / ' + b.qs.length + '</b> · ' + T2.praise(score, b.qs.length)));
        ctx.done(score, b.qs.length);
      }
    };
  };
  B.weakspots = function (box, b, id, ctx) {
    var st = tagStats(ctx.store), keys = Object.keys(st);
    if (!keys.length) { box.appendChild(h('p', null, 'Do some drills first. Your results for each question type will appear here.')); return; }
    keys.sort(function (a, c) { return st[a].c / st[a].t - st[c].c / st[c].t; });
    box.appendChild(h('p', { class: 'small' }, 'Your accuracy for each question type (all drills on this device). Practise the red ones first.'));
    box.appendChild(h('div', null, keys.map(function (k) {
      var p = Math.round(100 * st[k].c / st[k].t), cls = p >= 75 ? 'ok' : p >= 50 ? 'warn' : 'bad';
      return '<div class="lib-ws"><span>' + esc(k) + '</span><div class="lib-meter ' + cls + '"><i style="width:' + p + '%"></i></div><b>' + p + '%</b><span class="small">(' + st[k].c + '/' + st[k].t + ')</span></div>';
    }).join('')));
    var weakest = keys[0];
    box.appendChild(h('div', { class: 'note' }, '🎯 Focus next on: <b>' + esc(weakest) + '</b>'));
    var r = h('button', { class: 'btn ghost', type: 'button' }, 'Reset my results'); r.onclick = function () { ctx.store.data.tags = {}; ctx.store.save(); location.reload(); };
    box.appendChild(r);
  };

  /* ---------- be the marker: essays with rubric scores ---------- */
  B.essaymark = function (box, b, id, ctx) {
    var crit = ['Task completion', 'Structure', 'Grammar', 'Vocabulary', 'Spelling & punctuation'];
    b.essays.forEach(function (e, ei) {
      var c = h('div', { class: 'q' });
      c.appendChild(h('div', { class: 'qt' }, esc(e.title)));
      c.appendChild(h('div', { class: 'passage lib-essay' }, e.text.split('\n\n').map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('')));
      var tbl = '<table class="lib-t"><tr><th>Criterion</th><th>Your mark (0–5)</th><th class="rv">Teacher mark</th><th class="rv">Comment</th></tr>' + crit.map(function (cr, i) {
        return '<tr><td>' + cr + '</td><td><select data-i="' + i + '"><option value="">–</option>' + [0, 1, 2, 3, 4, 5].map(function (v) { return '<option>' + v + '</option>'; }).join('') + '</select></td><td class="rv"><b>' + e.scores[i] + '</b></td><td class="rv small">' + esc(e.comments[i]) + '</td></tr>';
      }).join('') + '</table>';
      var t = h('div', { class: 'lib-mark' }, tbl); c.appendChild(t);
      var bt = h('button', { class: 'btn', type: 'button' }, 'Compare with the teacher\'s marks'), fb = h('div');
      bt.onclick = function () {
        t.classList.add('show');
        var mine = 0, diff = 0, tot = e.scores.reduce(function (a, x) { return a + x; }, 0);
        t.querySelectorAll('select').forEach(function (s) { var v = +s.value || 0; mine += v; diff += Math.abs(v - e.scores[+s.dataset.i]); });
        fb.innerHTML = '<div class="result">Teacher: <b>' + tot + ' / 25</b> · You: <b>' + mine + ' / 25</b> · ' + (diff <= 3 ? '🎯 You mark like a teacher!' : diff <= 6 ? '👍 Close. Read the comments.' : '📖 Read the comments carefully.') + '</div>' + (e.tip ? '<div class="note">' + esc(e.tip) + '</div>' : '');
        ctx.done(Math.max(0, 25 - diff * 2), 25);
      };
      c.appendChild(bt); c.appendChild(fb); box.appendChild(c);
    });
  };

  /* ---------- check my paragraph ---------- */
  var RULES = [
    [/\b(am|is|are) agree\b/gi, '“agree” is a verb: say “I agree”, not “I am agree”.'],
    [/\bmore (better|worse|bigger|smaller|easier|harder|faster|cheaper|older|younger|taller|happier)\b/gi, 'Don’t use “more” with -er: “better”, not “more better”.'],
    [/\bmost (best|biggest|easiest|happiest|tallest)\b/gi, 'Don’t use “most” with -est.'],
    [/\b(informations|advices|furnitures|homeworks|equipments|knowledges|evidences|luggages)\b/gi, 'This noun is uncountable: no -s.'],
    [/\ban? (information|advice|homework|furniture|equipment)\b/gi, 'Uncountable noun: no “a/an”. Say “some advice / a piece of advice”.'],
    [/(^|[.!?]\s+)(However|Moreover|Furthermore|Therefore|Firstly|Secondly|Thirdly|Finally|In addition|In conclusion|For example|On the other hand|As a result|Nevertheless|In my opinion|In my view|To sum up|Consequently)(?!,)\s/g, 'Put a comma after a linking word at the start of a sentence.'],
    [/(^|[^A-Za-z'])i(?=[\s'’])/g, 'Write “I” with a capital letter.'],
    [/\b(he|she|it) (have|do|go|want|like|need|make|say|live|work|study)\b/gi, 'He/she/it + verb-s: “she goes”, “he has”.'],
    [/\b(people|children|students|they|we) (is|was|has)\b/gi, 'Plural subject: use “are / were / have”.'],
    [/\b(people|children|students|teachers|parents|they|we|you|I) (thinks|learns|says|wants|likes|needs|makes|goes|does|plays|studies|lives|works|believes|feels|knows|uses|spends|gets)\b/g, 'Plural subject (or I/you): no -s on the verb: “students learn”, “people think”.'],
    [/\bthere (own|families|family|friends|parents|homework|house|houses|school|teacher|teachers|children|lives|phones|books|ideas|opinion)\b/gi, 'Use “their” (belonging to them), not “there”.'],
    [/\b(it is|it's) (waste of time|good idea|bad idea|big problem)\b/gi, 'Add “a”: “it is a waste of time”.'],
    [/\b(everyone|everybody|nobody|each|someone) (are|have|were)\b/gi, 'Everyone/nobody/each take a singular verb: “everyone has”.'],
    [/\balthough\b[^.!?]*\bbut\b/gi, 'Use “although” OR “but”, not both.'],
    [/\b(because|although|while|when|if)\b[^.!?,]{2,}\.\s*$/gim, ''],
    [/\b(discuss|enter|reach|marry) (about|to|into|with)\b/gi, 'This verb takes no preposition: “discuss the problem”, “reach the city”.'],
    [/\b(an) (university|uniform|useful|european|one)\b/gi, 'Use “a” before a “you” sound: “a university”.'],
    [/\ba (hour|honest|apple|orange|egg|idea|interesting|important|old|exam|elephant|umbrella)\b/gi, 'Use “an” before a vowel sound.'],
    [/\b(the life|the nature|the society|the happiness)\b/gi, 'General ideas usually take no “the”: “Life is short.”'],
    [/\b(then)\b(?= (me|him|her|them|us|you|before|ever|expected))/gi, 'For comparisons use “than”.'],
    [/\b(alot)\b/gi, 'Write “a lot” as two words.'],
    [/,\s*(however|therefore)\s*,/gi, 'Don’t join two sentences with “, however,”. Use a full stop or a semicolon before it.'],
    [/\b(didn't|did not|doesn't|does not|don't|do not) (went|saw|came|ate|took|made|wrote|bought|goes|does|has)\b/gi, 'After did/does/do not, use the base verb: “didn’t go”.'],
    [/\b(can|must|should|will|could|would) (to )?(went|goes|going|played|plays)\b/gi, 'After a modal, use the base verb: “can go”.'],
    [/\s,/g, 'No space before a comma.'],
    [/\b(\w+) \1\b/gi, 'Repeated word.']
  ].filter(function (r) { return r[1]; });
  B.checker = function (box, b, id, ctx) {
    box.appendChild(h('p', { class: 'small' }, b.intro || 'Paste or type your paragraph, then press Check. The checker looks for the most common mistakes students make. It can’t catch everything, so always read your work again.'));
    var ta = h('textarea', { rows: '7', placeholder: 'Paste your writing here…' });
    ta.value = ctx.store.data.drafts[id] || (b.sample || '');
    var bt = h('button', { class: 'btn', type: 'button' }, '🩺 Check my paragraph'), out = h('div', { class: 'lib-live' });
    bt.onclick = function () {
      var t = ta.value; ctx.store.data.drafts[id] = t; ctx.store.save();
      var hits = [];
      RULES.forEach(function (r, ri) { var re = new RegExp(r[0].source, r[0].flags.indexOf('g') < 0 ? r[0].flags + 'g' : r[0].flags), m; while ((m = re.exec(t))) { var st = m.index + (m[1] && /^[^A-Za-z]*$/.test(m[1]) ? m[1].length : 0); hits.push({ s: st, e: m.index + m[0].length, msg: r[1], ri: ri }); if (!m[0].length) re.lastIndex++; } });
      hits.sort(function (a, c) { return a.s - c.s; });
      var html = '', pos = 0, list = [], k = 0;
      hits.forEach(function (x) { if (x.s < pos) return; k++; html += esc(t.slice(pos, x.s)) + '<mark class="er" title="' + esc(x.msg) + '">' + esc(t.slice(x.s, x.e)) + '<sup>' + k + '</sup></mark>'; pos = x.e; list.push(k + '. “' + t.slice(x.s, x.e).trim() + '”: ' + x.msg); });
      html += esc(t.slice(pos));
      out.innerHTML = (k ? '<div class="note">Found <b>' + k + '</b> possible mistake' + (k > 1 ? 's' : '') + '.</div>' : '<div class="why ok">✔ No common mistakes found. Well done! Now check your tenses and spelling yourself.</div>') +
        '<div class="lib-echo">' + html.replace(/\n/g, '<br>') + '</div>' + (k ? '<ol class="lib-errs">' + list.map(function (x) { return '<li>' + esc(x.replace(/^\d+\.\s*/, '')) + '</li>'; }).join('') + '</ol>' : '');
      T2.track('activity', 'Common Errors Clinic · paragraph checked (' + k + ' issues)');
      ctx.done(1, 1);
    };
    box.appendChild(ta); box.appendChild(bt); box.appendChild(out);
  };
  T2.libRules = RULES;

  /* ---------- error hunt (timed) ---------- */
  B.errorhunt = function (box, b, id, ctx) {
    var intro = h('div', null, '<p class="small">Each sentence has <b>one</b> wrong word. Click it as fast as you can! You have ' + b.seconds + ' seconds.</p>');
    var go = h('button', { class: 'btn', type: 'button' }, '▶ Start the hunt'); intro.appendChild(go); box.appendChild(intro);
    go.onclick = function () {
      intro.remove();
      var clock = h('div', { class: 'lib-clock' }); box.appendChild(clock);
      var left = b.seconds, score = 0, n = 0, over = false;
      var iv = setInterval(function () { clock.textContent = '⏱ ' + left + 's · Score ' + score; if (left-- <= 0) end(); }, 1000);
      clock.textContent = '⏱ ' + left + 's';
      var items = b.items.slice().sort(function () { return Math.random() - 0.5; });
      items.forEach(function (it, i) {
        var q = h('div', { class: 'q' }), fb = h('div'), ws = it.s.split(' ');
        var line = h('div', { class: 'lib-hunt' });
        ws.forEach(function (w, wi) {
          var sp = h('button', { type: 'button', class: 'lib-w' }, esc(w));
          sp.onclick = function () {
            if (q.dataset.done || over) return; q.dataset.done = 1; n++;
            var ok = wi === it.w; if (ok) score++;
            sp.classList.add(ok ? 'ok' : 'no'); line.children[it.w].classList.add('ok');
            fb.innerHTML = '<div class="why ' + (ok ? 'ok' : 'no') + '">' + (ok ? '✔ ' : '✘ ') + '“' + esc(ws[it.w]) + '” → <b>' + esc(it.fix) + '</b>. ' + esc(it.why || '') + '</div>';
            if (n === items.length) end();
          };
          line.appendChild(sp);
        });
        q.appendChild(h('div', { class: 'qt' }, '<span class="n">' + (i + 1) + '.</span>')); q.appendChild(line); q.appendChild(fb); box.appendChild(q);
      });
      function end() { if (over) return; over = true; clearInterval(iv); clock.textContent = '🏁 Score ' + score + ' / ' + items.length; box.appendChild(h('div', { class: 'result' }, '<b>' + score + ' / ' + items.length + '</b> · ' + T2.praise(score, items.length))); ctx.done(score, items.length); }
    };
  };

  /* ---------- dialogue builder (click lines in order) ---------- */
  B.dialogue = function (box, b, id, ctx) {
    box.appendChild(h('p', { class: 'small' }, (b.situation ? '<b>Situation:</b> ' + esc(b.situation) + '<br>' : '') + 'Click the lines in the correct order to build the conversation. Then listen to it.'));
    var built = h('ol', { class: 'lib-dlg' }), pool = h('div', { class: 'lib-pool' }), fb = h('div'), next = 0, errs = 0;
    var ord = b.lines.map(function (_, i) { return i; }).sort(function (a, c) { return (T2.hashStr(id + a) % 97) - (T2.hashStr(id + c) % 97); });
    ord.forEach(function (i) {
      var ln = b.lines[i];
      var bt = h('button', { class: 'opt', type: 'button' }, '<b>' + esc(ln[0]) + ':</b> ' + esc(ln[1]));
      bt.onclick = function () {
        if (i === next) { bt.remove(); built.appendChild(h('li', null, '<b>' + esc(ln[0]) + ':</b> ' + esc(ln[1]))); next++; fb.innerHTML = '';
          if (next === b.lines.length) { var s = Math.max(0, b.lines.length - errs); fb.innerHTML = '<div class="why ok">✔ Well done! ' + (errs ? errs + ' wrong tries.' : 'No mistakes!') + '</div>'; fb.appendChild(T2.listenBtn(b.lines.map(function (x) { return x[1]; }).join(' '), '🔊 Listen to the conversation')); ctx.done(s, b.lines.length); } }
        else { errs++; bt.classList.add('wrong'); setTimeout(function () { bt.classList.remove('wrong'); }, 600); fb.innerHTML = '<div class="why no">Not yet. Which line comes next?</div>'; }
      };
      pool.appendChild(bt);
    });
    box.appendChild(built); box.appendChild(pool); box.appendChild(fb);
    if (b.bank) box.appendChild(h('div', { class: 'note' }, '<b>Phrases used:</b> ' + esc(b.bank)));
  };

  /* ---------- record yourself ---------- */
  var canRec = !!(navigator.mediaDevices && window.MediaRecorder);
  function recorder(onStop) {
    var api = { rec: null, chunks: [] };
    api.start = function () {
      return navigator.mediaDevices.getUserMedia({ audio: true }).then(function (st) {
        api.chunks = []; api.rec = new MediaRecorder(st);
        api.rec.ondataavailable = function (e) { api.chunks.push(e.data); };
        api.rec.onstop = function () { st.getTracks().forEach(function (t) { t.stop(); }); onStop(URL.createObjectURL(new Blob(api.chunks, { type: api.rec.mimeType || 'audio/webm' }))); };
        api.rec.start();
      });
    };
    api.stop = function () { if (api.rec && api.rec.state === 'recording') api.rec.stop(); };
    return api;
  }
  B.record = function (box, b, id, ctx) {
    box.appendChild(h('p', { class: 'small' }, b.intro || 'Listen to the model, then record yourself and compare. Recordings stay on your device; nothing is uploaded.'));
    if (!canRec) box.appendChild(h('div', { class: 'note' }, 'Recording is not available in this browser. Use Chrome, Edge or Safari, or practise aloud with the model.'));
    b.lines.forEach(function (ln, i) {
      var q = h('div', { class: 'q lib-rec' });
      q.appendChild(h('div', { class: 'qt' }, '<span class="n">' + (i + 1) + '.</span>' + esc(ln)));
      q.appendChild(T2.listenBtn(ln, '🔊 Model'));
      if (canRec) {
        var audio = h('audio', { controls: '' }); audio.style.display = 'none';
        var r = recorder(function (url) { audio.src = url; audio.style.display = 'block'; ctx.done(1, 1); });
        var bt = h('button', { class: 'listen', type: 'button' }, '🎙 Record');
        bt.onclick = function () {
          if (bt.dataset.on) { delete bt.dataset.on; bt.textContent = '🎙 Record again'; r.stop(); }
          else r.start().then(function () { bt.dataset.on = 1; bt.textContent = '⏹ Stop'; }).catch(function () { bt.textContent = '🎙 Microphone blocked'; });
        };
        q.appendChild(bt); q.appendChild(audio);
      }
      box.appendChild(q);
    });
  };

  /* ---------- pronunciation check (speech recognition) ---------- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  B.pronounce = function (box, b, id, ctx) {
    box.appendChild(h('p', { class: 'small' }, 'Press 🔊 to hear the sentence, then 🎤 and read it aloud. Your browser writes down what it heard and gives a clarity score. Words it heard differently are shown in red.' + (SR ? '' : ' <b>Your browser does not support this.</b> Please use Google Chrome or Edge.')));
    var total = 0, sum = 0;
    b.items.forEach(function (sent, i) {
      var q = h('div', { class: 'q' }), fb = h('div');
      q.appendChild(h('div', { class: 'qt' }, '<span class="n">' + (i + 1) + '.</span>' + esc(sent)));
      q.appendChild(T2.listenBtn(sent));
      if (SR) {
        var bt = h('button', { class: 'listen', type: 'button' }, '🎤 Speak');
        bt.onclick = function () {
          var rec = new SR(); rec.lang = 'en-GB'; rec.interimResults = false; rec.maxAlternatives = 1;
          bt.textContent = '🎤 Listening…';
          rec.onresult = function (e) {
            var said = e.results[0][0].transcript, tw = words(sent), sw = words(said), hit = 0, used = {};
            var html = tw.map(function (w) { var k = sw.indexOf(w); while (k > -1 && used[k]) k = sw.indexOf(w, k + 1); if (k > -1) { used[k] = 1; hit++; return '<span class="good-s">' + esc(w) + '</span>'; } return '<span class="bad-s" style="text-decoration:none">' + esc(w) + '</span>'; }).join(' ');
            var p = Math.round(100 * hit / tw.length); total++; sum += p;
            fb.innerHTML = '<div class="why ' + (p >= 80 ? 'ok' : 'no') + '"><b>Clarity: ' + p + '%</b> · ' + (p >= 90 ? 'Excellent!' : p >= 70 ? 'Good. Practise the red words.' : 'Listen again and speak slowly and clearly.') + '<br>' + html + '<br><span class="small">I heard: “' + esc(said) + '”</span></div>';
            if (total === b.items.length) ctx.done(Math.round(sum / total), 100);
          };
          rec.onerror = function () { fb.innerHTML = '<div class="why no">I couldn’t hear you. Check that the microphone is allowed, then try again.</div>'; };
          rec.onend = function () { bt.textContent = '🎤 Speak'; };
          rec.start();
        };
        q.appendChild(bt);
      }
      q.appendChild(fb); box.appendChild(q);
    });
  };

  /* ---------- grade vocabulary: flashcards · challenge · word list ---------- */
  var GRADES = [['grade9-general', 'Grade 9 General'], ['grade9-advanced-10-general', 'Grade 9 Advanced & 10 General'], ['grade10-advanced-11-general', 'Grade 10 Advanced & 11 General'], ['grade11-advanced-12-general', 'Grade 11 Advanced & 12 General'], ['grade12-advanced', 'Grade 12 Advanced']];
  var cache = {};
  function loadGrade(g) {
    if (cache[g]) return Promise.resolve(cache[g]);
    var saved = window.T2_CHAPTERS; window.T2_CHAPTERS = [];
    function load(src) { return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
    return load('../term2/' + g + '/ch3.js').then(function () { return load('../term2/' + g + '/ch4.js'); }).then(function () {
      var chs = window.T2_CHAPTERS.map(function (c) { return { title: c.title, words: c.vocab.words }; });
      window.T2_CHAPTERS = saved; cache[g] = chs; return chs;
    });
  }
  function gradePicker(ctx, onPick) {
    var row = h('div', { class: 'lib-grades' });
    var cur = ctx.store.data.grade;
    row.innerHTML = '<b>My class:</b> ';
    GRADES.forEach(function (g) {
      var bt = h('button', { class: 'chip lib-g' + (cur === g[0] ? ' on' : ''), type: 'button' }, esc(g[1]));
      bt.onclick = function () { ctx.store.data.grade = g[0]; ctx.store.save(); row.querySelectorAll('.lib-g').forEach(function (x) { x.classList.remove('on'); }); bt.classList.add('on'); onPick(g[0]); };
      row.appendChild(bt);
    });
    if (cur) setTimeout(function () { onPick(cur); }, 0);
    return row;
  }
  B.flashcards = function (box, b, id, ctx) {
    var area = h('div'); box.appendChild(gradePicker(ctx, show)); box.appendChild(area);
    if (!ctx.store.data.grade) area.innerHTML = '<p class="small">Choose your class to see your Term 2 words.</p>';
    function show(g) {
      area.innerHTML = '<p class="small">Loading…</p>';
      loadGrade(g).then(function (chs) {
        var lb = ctx.store.data.leitner = ctx.store.data.leitner || {};
        var chSel = ctx.store.data.fch || 'all', all = [];
        chs.forEach(function (c, ci) { c.words.forEach(function (w) { all.push({ w: w, ch: ci }); }); });
        function deck() {
          var d = all.filter(function (x) { return chSel === 'all' || String(x.ch) === chSel; });
          d.sort(function (a, c) { return (lb[g + a.w.w] || 0) - (lb[g + c.w.w] || 0) || (T2.hashStr(a.w.w) % 50) - (T2.hashStr(c.w.w) % 50); });
          return d;
        }
        var d = deck(), i = 0;
        area.innerHTML = '';
        var tabs = h('div', { class: 'lib-grades' });
        [['all', 'Both chapters']].concat(chs.map(function (c, ci) { return [String(ci), c.title.replace(/^Chapter (\d+):.*/, 'Chapter $1')]; })).forEach(function (t) {
          var bt = h('button', { class: 'chip lib-g' + (chSel === t[0] ? ' on' : ''), type: 'button' }, esc(t[1]));
          bt.onclick = function () { ctx.store.data.fch = t[0]; ctx.store.save(); show(g); };
          tabs.appendChild(bt);
        });
        area.appendChild(tabs);
        var stat = h('div', { class: 'small' }); area.appendChild(stat);
        var card = h('div', { class: 'lib-card', tabindex: '0', role: 'button', 'aria-label': 'Flip card' }); area.appendChild(card);
        var ctr = h('div', { class: 'lib-fc-btns' }); area.appendChild(ctr);
        function stats() { var known = d.filter(function (x) { return (lb[g + x.w.w] || 0) >= 2; }).length; stat.innerHTML = '🧠 Known: <b>' + known + ' / ' + d.length + '</b> words · Cards you mark “Still learning” come back first.'; }
        function render() {
          var x = d[i]; if (!x) return;
          card.classList.remove('flip');
          card.innerHTML = '<div class="f">' + esc(x.w.w) + '<span class="small">' + esc(x.w.p || '') + ' · card ' + (i + 1) + ' of ' + d.length + ' · tap to flip</span></div><div class="b"><b>' + esc(x.w.w) + '</b><p>' + esc(x.w.d) + '</p><p class="small"><i>' + esc(x.w.e || '') + '</i></p></div>';
          stats();
        }
        card.onclick = function () { card.classList.toggle('flip'); };
        card.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.classList.toggle('flip'); } };
        var lis = h('button', { class: 'listen', type: 'button' }, '🔊 Listen'); lis.onclick = function () { var x = d[i]; T2.say(x.w.w + '. ' + (x.w.e || ''), null); };
        var no = h('button', { class: 'btn ghost', type: 'button' }, '🔁 Still learning'), yes = h('button', { class: 'btn', type: 'button' }, '✔ I know it');
        function nextCard(k) { var x = d[i]; lb[g + x.w.w] = k ? Math.min(3, (lb[g + x.w.w] || 0) + 1) : 0; ctx.store.save(); ctx.points(k ? 2 : 1); i = (i + 1) % d.length; if (i === 0) { d = deck(); ctx.done(d.filter(function (x) { return (lb[g + x.w.w] || 0) >= 2; }).length, d.length); } render(); }
        no.onclick = function () { nextCard(false); }; yes.onclick = function () { nextCard(true); };
        ctr.appendChild(lis); ctr.appendChild(no); ctr.appendChild(yes);
        render();
      }).catch(function () { area.innerHTML = '<p>Could not load the words. Check your connection.</p>'; });
    }
  };
  B.wordchallenge = function (box, b, id, ctx) {
    var area = h('div'); box.appendChild(gradePicker(ctx, show)); box.appendChild(area);
    if (!ctx.store.data.grade) area.innerHTML = '<p class="small">Choose your class to start this week’s challenge.</p>';
    function show(g) {
      loadGrade(g).then(function (chs) {
        var all = []; chs.forEach(function (c) { all = all.concat(c.words); });
        var wk = Math.floor((Date.now() / 864e5 + 3) / 7), seed = T2.hashStr(g + wk);
        var pick = all.map(function (w, i) { return [T2.hashStr(seed + w.w), w]; }).sort(function (a, c) { return a[0] - c[0]; }).slice(0, 10).map(function (x) { return x[1]; });
        var qs = pick.map(function (w, i) {
          var others = all.filter(function (x) { return x.w !== w.w; }).map(function (x) { return [T2.hashStr(w.w + x.w), x]; }).sort(function (a, c) { return a[0] - c[0]; }).map(function (x) { return x[1]; });
          var blankEx = (w.e || '').replace(new RegExp(w.w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), '_____');
          if (blankEx.indexOf('_____') > -1 && i % 2 === 0) return { q: 'Complete: “' + blankEx + '”', o: [w.w, others[0].w, others[1].w], a: 0, keepOrder: false };
          return { q: 'Which word means: “' + w.d + '”?', o: [w.w, others[0].w, others[1].w], a: 0 };
        });
        area.innerHTML = '<p class="small">🗓 Week ' + (wk % 52 + 1) + ' challenge · 10 words from your Term 2 chapters · a new set every week.</p>';
        var qw = h('div'); area.appendChild(qw);
        T2.quiz(qw, { qs: qs, mode: 'practice', id: id + g + wk, label: 'Word Builder · weekly challenge', store: ctx.store, onDone: function (s, t) { ctx.done(s, t); } });
      });
    }
  };
  B.wordlist = function (box, b, id, ctx) {
    var area = h('div'); box.appendChild(gradePicker(ctx, show)); box.appendChild(area);
    if (!ctx.store.data.grade) area.innerHTML = '<p class="small">Choose your class to see and print your word list.</p>';
    function show(g) {
      loadGrade(g).then(function (chs) {
        var name = GRADES.filter(function (x) { return x[0] === g; })[0][1];
        area.innerHTML = '';
        var pr = h('button', { class: 'btn noprint', type: 'button' }, '🖨 Print my word list');
        pr.onclick = function () { document.body.classList.add('lib-print-list'); window.print(); setTimeout(function () { document.body.classList.remove('lib-print-list'); }, 500); ctx.done(1, 1); };
        area.appendChild(pr);
        var html = '<div class="lib-list"><h3>Term 2 word list · ' + esc(name) + '</h3>';
        chs.forEach(function (c) {
          html += '<h4>' + esc(c.title) + '</h4><table class="lib-t"><tr><th>Word</th><th>Type</th><th>Meaning</th><th>Example</th><th class="lib-tick">✔</th></tr>' +
            c.words.map(function (w) { return '<tr><td><b>' + esc(w.w) + '</b></td><td>' + esc(w.p || '') + '</td><td>' + esc(w.d) + '</td><td><i>' + esc(w.e || '') + '</i></td><td class="lib-tick">☐</td></tr>'; }).join('') + '</table>';
        });
        html += '<p class="small">Developed by Ms Rana Rayes, Cycle 3 English Language Teacher · English Learning Hub · Not an official MOE publication</p></div>';
        area.appendChild(h('div', null, html));
      });
    }
  };
})();
