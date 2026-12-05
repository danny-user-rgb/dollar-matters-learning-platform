/* Page logic. Each page sets <body data-page="..."> and gets its function here. */
(function () {
  var ICONS = [
    '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',
    '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
    '<line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/>',
    '<path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2h0V5z"/><path d="M2 9v1c0 1.1.9 2 2 2h1"/><path d="M16 11h.01"/>',
    '<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/>',
    '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    '<line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
    '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>'
  ];
  var CARD_ICONS = {
    insight: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.3 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    mistake: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    'try': '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>'
  };
  var CARD_TITLES = { insight: 'Key insight', mistake: 'Common mistake', 'try': 'Try it' };
  var CHECK = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B7F4B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Complete"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var STAR = '<svg width="32" height="32" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>';

  function $(id) { return document.getElementById(id); }
  function svgIcon(i) { return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[i] + '</svg>'; }
  function qs(name) { return new URLSearchParams(location.search).get(name); }
  function say(el, text, kind) { el.textContent = text || ''; el.className = 'msg' + (kind ? ' ' + kind : ''); }
  function busy(btn, on, label) { btn.disabled = !!on; if (label !== undefined) { if (on) { btn._t = btn.textContent; btn.textContent = label; } else if (btn._t) btn.textContent = btn._t; } }
  var P = {};

  /* ---------- log in / sign up ---------- */
  P.index = function () {
    DM.user().then(function (u) {
      if (u) { location.replace('dashboard'); return; }
      var signup = false, form = $('auth-form'), msg = $('auth-msg'), cta = $('cta');
      if (!DM.live) $('demo-note').hidden = false;
      function paint() {
        $('name-field').hidden = !signup; $('forgot').hidden = signup;
        cta.textContent = signup ? 'Create account' : 'Log in';
        $('prompt').textContent = signup ? 'Already have an account?' : 'New here?';
        $('toggle').textContent = signup ? 'Log in' : 'Create an account';
        $('dm-pass').autocomplete = signup ? 'new-password' : 'current-password';
        say(msg, '');
      }
      $('toggle').addEventListener('click', function () { signup = !signup; paint(); });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var first = $('dm-name').value.trim(), email = $('dm-email').value.trim(), pw = $('dm-pass').value;
        if (signup && !first) return say(msg, 'Please enter your first name.', 'err');
        if (!email) return say(msg, 'Please enter your email.', 'err');
        if (signup && pw.length < 8) return say(msg, 'Your password needs at least 8 characters.', 'err');
        if (!pw) return say(msg, 'Please enter your password.', 'err');
        say(msg, ''); busy(cta, true, 'One moment');
        var p = signup ? DM.signUp({ first: first, email: email, password: pw }) : DM.signIn({ email: email, password: pw }).then(function () { return {}; });
        p.then(function (res) {
          if (res.needsConfirm) { busy(cta, false); say(msg, 'Almost there. Check your email for a link to confirm your account, then log in.', 'ok'); return; }
          location.href = 'dashboard';
        }).catch(function (e2) { busy(cta, false); say(msg, DM.friendly(e2), 'err'); });
      });
      paint();
    });
  };

  /* ---------- forgot password ---------- */
  P.forgot = function () {
    var msg = $('fp-msg');
    $('send').addEventListener('click', function () {
      var email = $('fp-email').value.trim();
      if (!email) return say(msg, 'Please enter your email.', 'err');
      var b = $('send'); busy(b, true, 'Sending');
      DM.sendReset(email).then(function () {
        busy(b, false); $('fp-form').hidden = true; $('fp-sent').hidden = false;
      }).catch(function (e) { busy(b, false); say(msg, DM.friendly(e), 'err'); });
    });
    $('again').addEventListener('click', function () { $('fp-sent').hidden = true; $('fp-form').hidden = false; });
  };

  /* ---------- set a new password (from the reset email) ---------- */
  P.reset = function () {
    var msg = $('rp-msg');
    function show(u) {
      if (!u) { $('rp-bad').hidden = false; return; }
      $('rp-form').hidden = false;
      $('rp-go').addEventListener('click', function () {
        var pw = $('rp-new').value;
        if (pw.length < 8) return say(msg, 'Your password needs at least 8 characters.', 'err');
        var b = $('rp-go'); busy(b, true, 'Saving');
        DM.updatePassword(pw).then(function () { location.href = 'dashboard'; })
          .catch(function (e) { busy(b, false); say(msg, DM.friendly(e), 'err'); });
      });
    }
    DM.user().then(function (u) {
      if (u) return show(u);
      setTimeout(function () { DM.user().then(show); }, 1200);
    });
  };

  /* ---------- dashboard ---------- */
  P.dashboard = function () {
    DM.guard().then(function (u) {
      return Promise.all([DM.progress(), DM.activity()]).then(function (r) { return [u, r[0], r[1]]; });
    }).then(function (r) {
      var u = r[0], prog = r[1], days = r[2];
      var S = DM.summary(prog), secs = DM.sections;
      $('hello').textContent = (S.started ? 'Welcome back, ' : 'Welcome, ') + (u.first || 'there');
      var cs = S.resume ? S.resume.sec : null;
      $('sub').textContent = S.started && cs ? 'You are in Section ' + (cs.lessons[0].secIndex + 1) + ', ' + cs.title + '.' : 'Start with Section 1, ' + secs[0].title + '.';

      /* resume card */
      var rc = $('resume');
      if (S.resume) {
        var l = S.resume, done = DM.sectionMastered(l.sec, prog), tot = l.sec.lessons.length;
        rc.innerHTML = '<span class="k">' + (S.started ? 'Pick up where you left off' : 'Start here') + '</span>' +
          '<div style="display:flex;flex-direction:column;gap:4px"><h2>' + DM.esc(l.title) + '</h2><span class="meta">Lesson ' + (l.secIndex + 1) + '.' + l.n + ' · ' + l.min + ' min</span></div>' +
          '<div class="bar-row"><div class="track" role="img" aria-label="' + done + ' of ' + tot + ' lessons done in Section ' + (l.secIndex + 1) + '"><div style="width:' + (done / tot * 100) + '%"></div></div><span>' + done + ' of ' + tot + ' done</span></div>' +
          '<a class="btn" href="lesson?id=' + l.id + '">' + (S.started ? 'Resume lesson' : 'Start lesson') + ' <span aria-hidden="true">→</span></a>';
      } else {
        rc.innerHTML = '<span class="k">All caught up</span><div style="display:flex;flex-direction:column;gap:4px"><h2>You have finished every lesson that is ready</h2><span class="meta">New lessons are on the way.</span></div><a class="btn" href="learn">Back to the library</a>';
      }

      /* streak */
      var set = {}; days.forEach(function (d) { set[d] = 1; });
      var n = DM.streak(days), todayOn = !!set[DM.today()];
      $('streak-n').textContent = n > 0 ? n + ' day streak' : 'No streak yet';
      $('streak-hint').textContent = n === 0 ? 'Do a lesson today to start one' : todayOn ? 'Keep it going tomorrow' : 'Do a lesson today to keep it going';
      var now = new Date(), dow = (now.getDay() + 6) % 7, wk = '';
      for (var i = 0; i < 7; i++) {
        var d = new Date(now); d.setDate(now.getDate() - dow + i);
        wk += '<div class="day"><i class="' + (set[d.toLocaleDateString('en-CA')] ? 'on' : '') + '" aria-hidden="true"></i><span>' + 'MTWTFSS'[i] + '</span></div>';
      }
      $('days').innerHTML = wk;

      /* review */
      var rv = $('review');
      if (S.review.length) {
        var names = S.review.slice(0, 2).map(function (l) { return DM.esc(l.title); }).join(' and ');
        rv.className = 'review';
        rv.innerHTML = '<b>' + S.review.length + (S.review.length === 1 ? ' lesson' : ' lessons') + ' to review</b><span>' + names + (S.review.length === 1 ? ' needs' : ' need') + ' another try.</span><a href="quiz?id=' + S.review[0].id + '">Review now →</a>';
      } else {
        rv.className = 'review calm';
        rv.innerHTML = '<b>Nothing to review</b><span>Lessons you do not pass on the first try show up here.</span>';
      }

      /* path */
      var curSec = S.started && cs ? cs : secs[0], html = '', doneCount = 0;
      secs.forEach(function (s, i) {
        var done = DM.sectionDone(s, prog); if (done) doneCount++;
        var allSoon = s.lessons.every(function (l) { return l.soon; });
        var m = DM.sectionMastered(s, prog);
        var cls = done ? 'done' : (s === curSec ? 'cur' : '');
        var meta = done ? 'Done' : allSoon ? 'Coming soon' : (s === curSec || m) ? m + ' of ' + s.lessons.length + ' lessons' : s.lessons.length + ' lessons';
        html += '<a class="tile ' + cls + '" href="learn#sec-' + (i + 1) + '"><span class="circle">' + svgIcon(s.icon) + '</span><span class="tt"><b>' + DM.esc(s.title) + '</b><span>' + meta + '</span></span>' + (done ? CHECK.replace('<svg ', '<svg class="ck" ') : '') + '</a>';
      });
      $('tiles').innerHTML = html;
      $('path-count').textContent = doneCount + ' of ' + secs.length + ' sections done';
    });
  };

  /* ---------- learn library ---------- */
  P.learn = function () {
    DM.guard().then(function (u) { return DM.progress(); }).then(function (prog) {
      var S = DM.summary(prog), secs = DM.sections;
      var curSec = S.started && S.resume ? S.resume.sec : secs[0];
      $('tally').innerHTML = '<strong style="color:#1B7F4B">' + S.mastered.length + '</strong> mastered &nbsp;·&nbsp; <strong style="color:#C8305E">' + S.review.length + '</strong> to review';
      var html = '';
      secs.forEach(function (s, i) {
        var done = DM.sectionDone(s, prog), allSoon = s.lessons.every(function (l) { return l.soon; });
        var m = DM.sectionMastered(s, prog);
        var state = done ? 'done' : s === curSec && !allSoon ? 'cur' : 'todo';
        var meta = done ? 'Complete' : allSoon ? 'Coming soon' : (state === 'cur' || m) ? m + ' of ' + s.lessons.length + ' lessons mastered' : s.lessons.length + ' lessons';
        var rows = '';
        s.lessons.forEach(function (l) {
          if (l.soon) { rows += '<div class="lesson soon"><span class="st"></span><span class="nm">' + DM.esc(l.title) + '</span><span class="min">Coming soon</span></div>'; return; }
          var mastered = prog[l.id] && prog[l.id].mastered, now = S.resume && S.resume.id === l.id, nxt = S.next && S.next.id === l.id;
          var st = mastered ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B7F4B" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Mastered"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : now ? '<span class="dot" role="img" aria-label="Up now"></span>' : nxt ? '<span class="dot ring" role="img" aria-label="Up next"></span>' : '';
          var tail = now ? '<span class="pill">' + (S.started ? 'Resume' : 'Start') + '</span>' : '<span class="min">' + l.min + ' min</span>';
          rows += '<a class="lesson' + (now ? ' now' : '') + '" href="lesson?id=' + l.id + '"><span class="st">' + st + '</span><span class="nm">' + DM.esc(l.title) + '</span>' + tail + '</a>';
        });
        var open = (s === curSec && !location.hash) || location.hash === '#sec-' + (i + 1);
        html += '<section class="sec ' + state + (open ? ' open' : '') + '" id="sec-' + (i + 1) + '"><button class="sec-head" type="button" aria-expanded="' + open + '" aria-controls="les-' + (i + 1) + '"><span class="circle">' + svgIcon(s.icon) + '</span><span class="tt"><b>' + DM.esc(s.title) + '</b><span>' + meta + '</span></span>' + (done ? CHECK : '') + '<svg class="chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#657084" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><div class="lessons" id="les-' + (i + 1) + '">' + rows + '</div></section>';
      });
      $('acc').innerHTML = html;
      Array.prototype.forEach.call(document.querySelectorAll('.sec'), function (sec) {
        var btn = sec.querySelector('.sec-head');
        btn.addEventListener('click', function () { var o = sec.classList.toggle('open'); btn.setAttribute('aria-expanded', o ? 'true' : 'false'); });
      });
      if (location.hash) { var t = document.querySelector(location.hash); if (t) t.scrollIntoView(); }
    });
  };

  /* ---------- progress ---------- */
  P.progress = function () {
    DM.guard().then(function () { return DM.progress(); }).then(function (prog) {
      var S = DM.summary(prog);
      $('n-practiced').textContent = S.practiced.length;
      $('n-mastered').textContent = S.mastered.length;

      /* analysis: by category + focus areas */
      Promise.all([DM.answers().catch(function () { return []; }), DM.ranks().catch(function () { return {}; })]).then(function (r2) {
        var A = DM.analyze(r2[0]), ranks = r2[1] || {};
        function rk(a, b) { return a ? '#' + a + ' of ' + b : '—'; }
        var cl = $('cat-list');
        if (!A.cats.length) {
          cl.innerHTML = '<p class="an-empty">Answer a few practice questions and your results by category will show up here.</p>';
        } else {
          cl.innerHTML = A.cats.map(function (c) {
            var r = ranks[c.sec.id] || {};
            var rows = c.lessons.map(function (x) {
              return '<li><span class="ln">' + DM.esc(x.l.title) + '</span><span class="lp">' + Math.round(x.c / x.n * 100) + '%</span><span class="lc">' + x.c + ' of ' + x.n + ' correct</span></li>';
            }).join('');
            return '<details class="cat"><summary><span class="cn">' + DM.esc(c.sec.title) + '</span>' +
              '<span class="cb" role="img" aria-label="' + c.pct + ' percent correct"><i style="width:' + c.pct + '%"></i></span>' +
              '<span class="cp">' + c.pct + '%</span>' +
              '<span class="cr">' + rk(r.sr, r.st) + ' · ' + rk(r.nr, r.nt) + '</span></summary><ul>' + rows + '</ul></details>';
          }).join('');
        }
        var F = A.focus, fl = $('focus-list'), tr = $('train');
        $('focus-d').textContent = 'Focus areas: your weakest spots · last ' + (F.window || DM.FOCUS_WINDOW) + ' answers';
        if (!F.items.length) {
          fl.innerHTML = '<p class="an-empty">' + (F.window ? 'Nothing is slipping right now. Nice work.' : 'Once you have answered some practice questions, the spots you miss most will show up here.') + '</p>';
          tr.classList.add('off'); tr.setAttribute('aria-disabled', 'true'); tr.removeAttribute('href');
        } else {
          fl.innerHTML = F.items.map(function (x) {
            return '<a class="fa" href="lesson?id=' + x.l.id + '"><span class="ln"><b>' + DM.esc(x.l.title) + '</b><span>' + DM.esc(x.l.sec.title) + '</span></span><span class="lp' + (x.pct < 50 ? ' bad' : '') + '">' + x.pct + '%</span><span class="lc">' + x.c + ' of ' + x.n + ' recent</span></a>';
          }).join('');
        }
      });
    });
  };

  /* ---------- lesson ---------- */
  function blockHtml(b, state) {
    if (b.t === 'p') return '<p>' + b.x + '</p>';
    if (b.t === 'h2') { state.n++; state.toc.push(['s' + state.n, b.x]); return '<h2 id="s' + state.n + '">' + DM.esc(b.x) + '</h2>'; }
    if (b.t === 'card') return '<div class="callout ' + b.k + '"><div class="head"><span class="icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + CARD_ICONS[b.k] + '</svg></span><span class="title">' + CARD_TITLES[b.k] + '</span></div><p>' + b.x + '</p></div>';
    if (b.t === 'example') {
      var colors = { navy: 'background:#182E71;color:#FFFFFF', sky: 'background:#C5CBDB;color:#121828', azure: 'background:#3477D6;color:#FFFFFF' };
      var bar = b.bar ? '<div class="bar" role="img" aria-label="' + b.bar.map(function (x) { return x[0] + ' percent'; }).join(', ') + '">' + b.bar.map(function (x) { return '<div style="flex:' + x[0] + ' 1 0;' + colors[x[1]] + '">' + x[0] + '%</div>'; }).join('') + '</div>' : '';
      var amts = '<div class="amounts">' + b.amounts.map(function (a) { return '<div><b>' + DM.esc(a[0]) + '</b><span>' + DM.esc(a[1]) + '</span></div>'; }).join('') + '</div>';
      return '<div class="example"><span class="cap">' + DM.esc(b.title) + '</span>' + bar + amts + '</div>';
    }
    return '';
  }

  P.lesson = function () {
    var l = DM.find(qs('id'));
    if (!l || l.soon) { location.replace('learn'); return; }
    DM.guard().then(function (u) {
      var st = { n: 0, toc: [] };
      var body = l.blocks.map(function (b) { return blockHtml(b, st); }).join('');
      var gl = '<section class="glossary" id="glossary" aria-labelledby="glossary-h"><h2 id="glossary-h" style="margin:0">Glossary</h2><p class="sub">New to the lingo? Every term used above, in plain English.</p><div class="terms">' +
        l.glossary.map(function (g) { return '<div class="term"><b>' + DM.esc(g[0]) + '</b><span>' + DM.esc(g[1]) + '</span></div>'; }).join('') + '</div></section>';
      var faq = '<section class="faq" aria-labelledby="faq"><h2 id="faq" style="margin:0">Frequently asked</h2><div>' +
        l.faq.map(function (f, i) { return '<div class="faq-item"' + (i ? ' style="margin-top:20px"' : '') + '><h3>' + DM.esc(f[0]) + '</h3><p>' + DM.esc(f[1]) + '</p></div>'; }).join('') + '</div></section>';
      var idx = DM.lessons.indexOf(l), prev = DM.lessons[idx - 1], next = DM.lessons[idx + 1];
      function pn(x, label, right) {
        if (!x) return '<span></span>';
        var inner = '<small>' + label + '</small><strong>' + DM.esc(x.title) + '</strong>';
        var st = right ? ' style="text-align:right"' : '';
        return x.soon ? '<div class="soonpn"' + st + '>' + inner.replace('</strong>', '</strong><small>Coming soon</small>') + '</div>' : '<a href="lesson?id=' + x.id + '"' + st + '>' + inner + '</a>';
      }
      var stars = [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" data-n="' + n + '" aria-label="' + n + (n === 1 ? ' star' : ' stars') + '" aria-pressed="false">' + STAR + '</button>'; }).join('');
      var main = '<div class="wrap"><article>' +
        '<nav class="crumbs" aria-label="Breadcrumb"><a href="learn">Learn</a><span aria-hidden="true" style="color:#757575">/</span><a href="learn#sec-' + (l.secIndex + 1) + '">' + DM.esc(l.sec.title) + '</a><span aria-hidden="true" style="color:#757575">/</span><span>' + DM.esc(l.title) + '</span></nav>' +
        '<div style="display:flex;flex-direction:column;gap:16px"><h1>' + DM.esc(l.title) + '</h1><p class="byline">Written by Dollar Matters student volunteers' + (l.reviewed ? ' · Reviewed by ' + DM.esc(l.reviewed) : '') + ' · ' + l.min + ' min read</p></div>' +
        '<div class="audio" id="audio" hidden><button class="play" id="play" type="button" aria-label="Listen to this lesson"><svg id="play-ic" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button><div style="flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:10px"><span id="audio-l" style="font-size:14px;font-weight:500;color:#657084">Listen · ' + l.min + ' min</span><div aria-hidden="true" style="height:6px;border-radius:999px;background:#E2E6EA;position:relative;overflow:hidden"><div id="audio-bar" style="position:absolute;left:0;top:0;bottom:0;width:0;background:#182E71;border-radius:999px"></div></div></div><button class="speed" id="speed" type="button" aria-label="Playback speed">1×</button></div>' +
        '<div id="content" style="display:flex;flex-direction:column;gap:20px">' + body + '</div>' + gl + faq +
        '<a class="cta" href="quiz?id=' + l.id + '"><span>Practice what you just learned</span><span aria-hidden="true">→</span></a>' +
        '<section class="rating" aria-labelledby="rating-h"><div style="display:flex;flex-direction:column;gap:2px"><span class="t" id="rating-h">Help us improve</span><span class="s" id="rating-s">How useful was this lesson?</span></div><div class="stars" id="stars">' + stars + '</div></section>' +
        '<div class="pn">' + pn(prev, '← Previous', false) + pn(next, 'Next →', true) + '</div></article></div>';
      $('lesson-root').innerHTML = main;
      document.title = l.title + ' | Dollar Matters';

      /* progress + rating */
      DM.markViewed(l.id);
      var starEls = Array.prototype.slice.call(document.querySelectorAll('#stars button'));
      function paintStars(n) { starEls.forEach(function (b, i) { b.className = i < n ? 'on' : ''; b.setAttribute('aria-pressed', i + 1 === n ? 'true' : 'false'); }); }
      DM.rating(l.id).then(paintStars);
      starEls.forEach(function (b) {
        b.addEventListener('click', function () {
          var n = +b.getAttribute('data-n'); paintStars(n);
          $('rating-s').textContent = 'Thank you. Your feedback helps us improve.';
          DM.setRating(l.id, n);
        });
      });

      /* read aloud with the browser's built-in voice */
      if ('speechSynthesis' in window && window.SpeechSynthesisUtterance) {
        $('audio').hidden = false;
        var rates = [1, 1.25, 1.5, 0.75], ri = 0, playing = false;
        var text = $('content').innerText;
        function stop() { speechSynthesis.cancel(); playing = false; $('play-ic').innerHTML = '<path d="M8 5v14l11-7z"/>'; $('audio-bar').style.width = '0'; $('audio-l').textContent = 'Listen · ' + l.min + ' min'; }
        function start() {
          var u2 = new SpeechSynthesisUtterance(text); u2.rate = rates[ri];
          u2.onboundary = function (e) { $('audio-bar').style.width = Math.min(100, e.charIndex / text.length * 100) + '%'; };
          u2.onend = stop; u2.onerror = stop;
          speechSynthesis.cancel(); speechSynthesis.speak(u2); playing = true;
          $('play-ic').innerHTML = '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>';
          $('audio-l').textContent = 'Playing';
        }
        $('play').addEventListener('click', function () { playing ? stop() : start(); });
        $('speed').addEventListener('click', function () { ri = (ri + 1) % rates.length; $('speed').textContent = rates[ri] + '×'; if (playing) start(); });
        window.addEventListener('pagehide', function () { speechSynthesis.cancel(); });
      }
      if (location.hash) { var t = document.querySelector(location.hash); if (t) t.scrollIntoView(); }
    });
  };

  /* ---------- practice quiz ---------- */
  P.quiz = function () {
    DM.guard().then(function (u) {
      var key = 'dm_qstate_' + u.id, saved = null;
      try { saved = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) {}
      var wanted = qs('id'), pick, focusMode = !!qs('focus');
      if (focusMode) {
        pick = DM.answers().catch(function () { return []; }).then(function (a) {
          var F = DM.analyze(a).focus, fq = DM.focusQuestions(F);
          return fq.length ? { id: 'focus', focus: true, title: 'Your weak spots', sec: { title: 'Progress' }, secIndex: -1, quiz: fq } : null;
        });
      } else if (wanted) pick = Promise.resolve(DM.find(wanted));
      else if (saved && DM.find(saved.id) && !DM.find(saved.id).soon) pick = Promise.resolve(DM.find(saved.id));
      else pick = DM.progress().then(function (pr) { var S = DM.summary(pr); return S.resume || S.next; });
      return pick.then(function (l) { return [u, l, key, saved]; });
    }).then(function (r) {
      var l = r[1], key = r[2], saved = r[3];
      if (!l && qs('focus')) { location.replace('progress'); return; }
      if (!l || l.soon || !l.quiz) { location.replace('learn'); return; }
      var Q = l.quiz, L = ['A', 'B', 'C', 'D'], root = $('quiz');
      var st = { q: 0, sel: null, picked: null, score: 0, done: false, saved: null };
      if (!l.focus && saved && saved.id === l.id && saved.q < Q.length) st = { q: saved.q, sel: saved.sel, picked: saved.picked, score: saved.score, done: false, saved: null };
      function keep() { if (l.focus) return; try { if (st.done) localStorage.removeItem(key); else localStorage.setItem(key, JSON.stringify({ id: l.id, q: st.q, sel: st.sel, picked: st.picked, score: st.score })); } catch (e) {} }
      if (l.focus) $('q-crumbs').innerHTML = '<a href="progress">Progress</a><span aria-hidden="true" style="color:#757575">/</span><span>Weak spots</span>';
      else $('q-crumbs').innerHTML = '<a href="learn#sec-' + (l.secIndex + 1) + '">' + DM.esc(l.sec.title) + '</a><span aria-hidden="true" style="color:#757575">/</span><a href="lesson?id=' + l.id + '">' + DM.esc(l.title) + '</a><span aria-hidden="true" style="color:#757575">/</span><span>Practice</span>';
      document.title = (l.focus ? 'Weak spots' : 'Practice: ' + l.title) + ' | Dollar Matters';

      function confetti() {
        var cols = ['#182E71', '#3477D6', '#1B7F4B', '#C5CBDB', '#F2B544'], h = '';
        for (var i = 0; i < 28; i++) {
          var dx = ((i * 53) % 640) - 320, rot = ((i % 2) ? 1 : -1) * (360 + (i * 47) % 360), size = 6 + (i * 5) % 7, dur = 1.1 + ((i * 7) % 6) * 0.1, delay = (i % 7) * 0.03;
          h += '<span style="position:absolute;left:0;top:0;width:' + size + 'px;height:' + (size + (i % 2) * 4) + 'px;background:' + cols[i % cols.length] + ';border-radius:' + (i % 3 === 0 ? '999px' : '2px') + ';--dx:' + dx + 'px;--rot:' + rot + 'deg;opacity:0;animation:confetti ' + dur + 's ' + delay + 's ease-out forwards"></span>';
        }
        return '<div class="conf" aria-hidden="true">' + h + '</div>';
      }
      function render() {
        keep();
        if (st.done) {
          var need = Math.ceil(Q.length * 2 / 3), pass = st.score >= need;
          var av = DM.available(), nxt = l.focus ? null : av[av.indexOf(l) + 1];
          var msg = pass ? 'Lesson mastered.' + (nxt ? ' Next up: ' + DM.esc(nxt.title) + '.' : ' You have finished every lesson that is ready.') : 'Almost there. Look back over the lesson, then try again whenever you are ready. Getting ' + need + ' of ' + Q.length + ' marks it as mastered.';
          if (l.focus) { msg = st.score === Q.length ? 'Clean sweep. Those spots are looking much stronger.' : 'Good work. Your weak spots update as you answer, so come back to keep tightening them.'; }
          var btns = l.focus ? '<a class="btn" href="progress">Back to progress</a><button class="btn ghost" type="button" id="again">Train again</button>' : (pass && nxt ? '<a class="btn" href="lesson?id=' + nxt.id + '">Next lesson</a>' : '<a class="btn" href="lesson?id=' + l.id + '">Back to the lesson</a>') +
            '<button class="btn ghost" type="button" id="again">Practice again</button><a class="btn ghost" href="learn">Back to the library</a>';
          root.innerHTML = '<div class="result"><span class="score" style="color:' + (pass || (l.focus && st.score * 2 >= Q.length) ? '#1B7F4B' : '#C8305E') + '">' + st.score + ' of ' + Q.length + '</span><p>' + msg + '</p>' + (st.saved === false ? '<p class="msg err">We could not save this result. Check your connection and try again.</p>' : '') + '<div class="row">' + btns + '</div></div>';
          $('again').onclick = function () { if (l.focus) { location.reload(); return; } st = { q: 0, sel: null, picked: null, score: 0, done: false, saved: null }; render(); };
          return;
        }
        var cur = Q[st.q], answered = st.picked !== null, right = answered && st.picked === cur.a;
        var h = '<div class="qprog"><span class="l">Question ' + (st.q + 1) + ' of ' + Q.length + '</span><div class="qbar" role="img" aria-label="Quiz progress"><div style="width:' + (((st.q + (answered ? 1 : 0)) / Q.length) * 100) + '%"></div></div></div>';
        h += '<div class="qbody" style="margin-top:28px"><h1 class="page-title">' + DM.esc(cur.p) + '</h1><div class="opts">' + (right ? confetti() : '');
        cur.o.forEach(function (t, i) {
          var c = 'opt';
          if (answered) c += i === cur.a ? ' right' : i === st.picked ? ' wrong' : ' dim'; else if (i === st.sel) c += ' sel';
          h += '<button class="' + c + '" type="button" data-i="' + i + '"' + (answered ? ' disabled' : '') + '><span class="lt" aria-hidden="true">' + L[i] + '</span><span style="flex:1 1 auto;min-width:0">' + DM.esc(t) + '</span></button>';
        });
        h += '</div>';
        if (answered) h += '<div class="fb ' + (right ? 'ok' : 'no') + '" role="status"><b>' + (right ? 'Correct.' : 'Not quite.') + '</b><span>' + DM.esc(cur.why) + '</span></div>';
        var label = answered ? (st.q >= Q.length - 1 ? 'See results' : 'Next question') : (st.sel === null ? 'Select an answer' : 'Check answer');
        h += '<button class="cta-q' + (!answered && st.sel === null ? ' off' : '') + '" type="button" id="go">' + label + '</button></div>';
        root.innerHTML = h;
        Array.prototype.forEach.call(root.querySelectorAll('.opt'), function (b) { b.onclick = function () { if (st.picked === null) { st.sel = +b.getAttribute('data-i'); render(); } }; });
        $('go').onclick = function () {
          if (answered) {
            if (st.q >= Q.length - 1) {
              st.done = true;
              if (l.focus) DM.touch().catch(function () {});
              else DM.saveQuiz(l.id, st.score, Q.length).then(function () { st.saved = true; }, function () { st.saved = false; render(); });
            } else { st.q++; st.sel = null; st.picked = null; }
          } else if (st.sel !== null) {
            st.picked = st.sel; if (st.sel === cur.a) st.score++;
            DM.logAnswer(cur.lid || l.id, cur.qi !== undefined ? cur.qi : st.q, st.sel === cur.a).catch(function () {});
          }
          render();
        };
      }
      render();
    });
  };

  /* ---------- settings ---------- */
  P.settings = function () {
    DM.guard().then(function (u) {
      $('st-first').value = u.first; $('st-last').value = u.last; $('st-school').value = u.school || ''; $('st-email').value = u.email;
      var rem = Object.assign({ daily: true, weekly: true, announcements: false }, u.reminders || {});
      Array.prototype.forEach.call(document.querySelectorAll('.sw'), function (b) {
        var k = b.getAttribute('data-k');
        b.setAttribute('aria-checked', rem[k] ? 'true' : 'false');
        b.addEventListener('click', function () {
          rem[k] = !rem[k]; b.setAttribute('aria-checked', rem[k] ? 'true' : 'false');
          DM.setReminders(rem).catch(function (e) { rem[k] = !rem[k]; b.setAttribute('aria-checked', rem[k] ? 'true' : 'false'); say($('rem-msg'), DM.friendly(e), 'err'); });
        });
      });
      $('save-profile').addEventListener('click', function () {
        var b = $('save-profile'), m = $('profile-msg');
        if (!$('st-first').value.trim()) return say(m, 'Please enter your first name.', 'err');
        if (!$('st-email').value.trim()) return say(m, 'Please enter your email.', 'err');
        busy(b, true, 'Saving');
        DM.updateProfile({ first: $('st-first').value.trim(), last: $('st-last').value.trim(), school: $('st-school').value.trim(), email: $('st-email').value.trim() })
          .then(function (r) { busy(b, false); say(m, r && r.emailPending ? 'Saved. Check your new email address for a link to confirm the change.' : 'Saved.', 'ok'); })
          .catch(function (e) { busy(b, false); say(m, DM.friendly(e), 'err'); });
      });
      $('save-pass').addEventListener('click', function () {
        var b = $('save-pass'), m = $('pass-msg'), cu = $('st-cur').value, nw = $('st-new').value;
        if (!cu) return say(m, 'Please enter your current password.', 'err');
        if (nw.length < 8) return say(m, 'Your new password needs at least 8 characters.', 'err');
        busy(b, true, 'Updating');
        DM.verifyPassword(cu).then(function (ok) {
          if (!ok) throw new Error('Your current password is not right.');
          return DM.updatePassword(nw);
        }).then(function () { busy(b, false); $('st-cur').value = ''; $('st-new').value = ''; say(m, 'Password updated.', 'ok'); })
          .catch(function (e) { busy(b, false); say(m, DM.friendly(e), 'err'); });
      });
      var armed = false, timer;
      $('delete').addEventListener('click', function () {
        var b = $('delete');
        if (!armed) { armed = true; b.textContent = 'Click again to delete for good'; timer = setTimeout(function () { armed = false; b.textContent = 'Delete my account'; }, 6000); return; }
        clearTimeout(timer); busy(b, true, 'Deleting');
        DM.deleteAccount().then(function () { location.href = './'; })
          .catch(function (e) { busy(b, false); armed = false; b.textContent = 'Delete my account'; say($('delete-msg'), DM.friendly(e), 'err'); });
      });
    });
  };

  DM.page(function () { var f = P[document.body.getAttribute('data-page')]; if (f) f(); });
})();
