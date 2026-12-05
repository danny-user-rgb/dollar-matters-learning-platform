/* Dollar Matters data layer.
   One API, two backends:
   - Supabase (real accounts, shared database) when assets/config.js has keys.
   - Demo mode (everything saved in this browser only) when it does not. */
(function () {
  var cfg = window.DM_CONFIG || {};
  var live = !!(cfg.supabaseUrl && cfg.supabaseAnonKey && window.supabase);
  var sb = live ? window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey) : null;
  var DEFAULT_REMINDERS = { daily: true, weekly: true, announcements: false };
  var cur = null;

  function today() { return new Date().toLocaleDateString('en-CA'); }
  function nowIso() { return new Date().toISOString(); }
  /* Show pretty addresses: /dashboard instead of /dashboard.html, and / instead of /index.html */
  try {
    var p = location.pathname;
    if (/\.html$/.test(p)) { history.replaceState(null, '', p.replace(/index\.html$/, '').replace(/\.html$/, '') + location.search + location.hash); }
  } catch (e) {}
  function pageUrl(name) { return new URL(name, location.href).href; }

  /* ---------- course helpers ---------- */
  var sections = window.DM_COURSE || [];
  var flat = [];
  sections.forEach(function (s, si) {
    s.lessons.forEach(function (l, li) {
      l.sec = s; l.secIndex = si; l.index = li; l.n = li + 1;
      flat.push(l);
    });
  });
  function find(id) { return flat.filter(function (l) { return l.id === id; })[0] || null; }
  function available() { return flat.filter(function (l) { return !l.soon; }); }

  /* ---------- demo backend (localStorage) ---------- */
  function ldb() { try { return JSON.parse(localStorage.getItem('dm_db')) || { users: {} }; } catch (e) { return { users: {} }; } }
  function lsave(db) { localStorage.setItem('dm_db', JSON.stringify(db)); }
  function hash(s) {
    if (window.crypto && crypto.subtle && window.TextEncoder) {
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (b) {
        return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
      });
    }
    return Promise.resolve(btoa(unescape(encodeURIComponent(s))));
  }
  function err(msg) { return new Error(msg); }
  function localUser() {
    var email = localStorage.getItem('dm_session');
    if (!email) return null;
    var u = ldb().users[email];
    return u ? { id: email, email: email, first: u.first, last: u.last, reminders: u.reminders } : null;
  }
  function lmut(fn) { var db = ldb(); var u = db.users[cur.id]; fn(u); lsave(db); }

  var Local = {
    user: function () { return Promise.resolve(localUser()); },
    signUp: function (a) {
      var email = a.email.trim().toLowerCase();
      var db = ldb();
      if (db.users[email]) return Promise.reject(err('An account with that email already exists. Try logging in.'));
      return hash(a.password).then(function (h) {
        db.users[email] = { first: a.first, last: '', hash: h, reminders: DEFAULT_REMINDERS, progress: {}, activity: [], ratings: {} };
        lsave(db); localStorage.setItem('dm_session', email);
        return { needsConfirm: false };
      });
    },
    signIn: function (a) {
      var email = a.email.trim().toLowerCase();
      var u = ldb().users[email];
      if (!u) return Promise.reject(err('That email or password is not right.'));
      return hash(a.password).then(function (h) {
        if (h !== u.hash) throw err('That email or password is not right.');
        localStorage.setItem('dm_session', email);
      });
    },
    signOut: function () { localStorage.removeItem('dm_session'); return Promise.resolve(); },
    sendReset: function () { return Promise.reject(err('Password reset emails need the live database. This copy of the site is in demo mode.')); },
    updatePassword: function (pw) { return hash(pw).then(function (h) { lmut(function (u) { u.hash = h; }); }); },
    verifyPassword: function (pw) { return hash(pw).then(function (h) { return h === ldb().users[cur.id].hash; }); },
    updateProfile: function (p) {
      var email = (p.email || '').trim().toLowerCase();
      var db = ldb(); var u = db.users[cur.id];
      u.first = p.first; u.last = p.last;
      if (email && email !== cur.id) {
        if (db.users[email]) return Promise.reject(err('That email is already in use.'));
        db.users[email] = u; delete db.users[cur.id];
        localStorage.setItem('dm_session', email);
      }
      lsave(db); return Promise.resolve({});
    },
    setReminders: function (r) { lmut(function (u) { u.reminders = r; }); return Promise.resolve(); },
    deleteAccount: function () {
      var db = ldb(); delete db.users[cur.id]; lsave(db);
      localStorage.removeItem('dm_session'); return Promise.resolve();
    },
    progress: function () { return Promise.resolve(ldb().users[cur.id].progress || {}); },
    saveProgress: function (id, row) { lmut(function (u) { u.progress[id] = row; }); return Promise.resolve(); },
    logAnswer: function (id, q, ok) { lmut(function (u) { u.answers = u.answers || []; u.answers.push({ id: id, q: q, ok: !!ok, at: nowIso() }); if (u.answers.length > 3000) u.answers.shift(); }); return Promise.resolve(); },
    answers: function () { return Promise.resolve((ldb().users[cur.id].answers || []).slice()); },
    activity: function () { return Promise.resolve(ldb().users[cur.id].activity || []); },
    touch: function () { lmut(function (u) { var d = today(); if (u.activity.indexOf(d) < 0) u.activity.push(d); }); return Promise.resolve(); },
    rating: function (id) { return Promise.resolve((ldb().users[cur.id].ratings || {})[id] || 0); },
    setRating: function (id, n) { lmut(function (u) { u.ratings[id] = n; }); return Promise.resolve(); }
  };

  /* ---------- live backend (Supabase) ---------- */
  function check(r) { if (r.error) throw r.error; return r.data; }
  /* Reads are started once per page load and shared, and a write clears what it changes.
     The session is read from the browser first, so user, progress and activity load in parallel. */
  var memo = {};
  function sess() { return memo.sess || (memo.sess = sb.auth.getSession().then(function (r) { return r.data.session; })); }
  function once(key, fn) {
    if (memo[key]) return memo[key];
    var p = memo[key] = fn();
    p.then(null, function () { if (memo[key] === p) delete memo[key]; });
    return p;
  }
  function forget() { for (var k in memo) delete memo[k]; }
  var Live = {
    user: function () { return once('user', function () {
      return sess().then(function (s) {
        if (!s) return null;
        var u = s.user;
        return sb.from('profiles').select('*').eq('id', u.id).maybeSingle().then(function (p) {
          var row = p.data || {};
          var meta = u.user_metadata || {};
          return { id: u.id, email: u.email, first: row.first_name || meta.first_name || '', last: row.last_name || '', reminders: row.reminders || DEFAULT_REMINDERS };
        });
      });
    }); },
    signUp: function (a) {
      return sb.auth.signUp({ email: a.email.trim(), password: a.password, options: { data: { first_name: a.first }, emailRedirectTo: pageUrl('dashboard') } })
        .then(function (r) { if (r.error) throw r.error; return { needsConfirm: !r.data.session }; });
    },
    signIn: function (a) { forget(); return sb.auth.signInWithPassword({ email: a.email.trim(), password: a.password }).then(function (r) { if (r.error) throw r.error; }); },
    signOut: function () { forget(); return sb.auth.signOut(); },
    sendReset: function (email) { return sb.auth.resetPasswordForEmail(email.trim(), { redirectTo: pageUrl('reset-password') }).then(function (r) { if (r.error) throw r.error; }); },
    updatePassword: function (pw) { return sb.auth.updateUser({ password: pw }).then(function (r) { if (r.error) throw r.error; }); },
    verifyPassword: function (pw) { return sb.auth.signInWithPassword({ email: cur.email, password: pw }).then(function (r) { return !r.error; }); },
    updateProfile: function (p) {
      delete memo.user;
      return sb.from('profiles').upsert({ id: cur.id, first_name: p.first, last_name: p.last }).then(function (r) {
        if (r.error) throw r.error;
        if (p.email && p.email.trim() !== cur.email) {
          return sb.auth.updateUser({ email: p.email.trim() }).then(function (r2) { if (r2.error) throw r2.error; return { emailPending: true }; });
        }
        return {};
      });
    },
    setReminders: function (rem) { delete memo.user; return sb.from('profiles').upsert({ id: cur.id, reminders: rem }).then(check); },
    deleteAccount: function () { return sb.rpc('delete_my_account').then(function (r) { if (r.error) throw r.error; return sb.auth.signOut(); }); },
    progress: function () { return once('progress', function () {
      return sess().then(function (s) {
        if (!s) return {};
        return sb.from('progress').select('*').eq('user_id', s.user.id).then(function (r) {
          var out = {}; (check(r) || []).forEach(function (x) {
            out[x.lesson_id] = { best: x.best_score, total: x.total, mastered: x.mastered, viewedAt: x.viewed_at, updatedAt: x.updated_at };
          }); return out;
        });
      });
    }); },
    saveProgress: function (id, row) {
      delete memo.progress;
      return sb.from('progress').upsert({ user_id: cur.id, lesson_id: id, best_score: row.best, total: row.total, mastered: row.mastered, viewed_at: row.viewedAt, updated_at: row.updatedAt }).then(check);
    },
    logAnswer: function (id, q, ok) { delete memo.answers; return sb.from('answers').insert({ user_id: cur.id, lesson_id: id, q: q, correct: !!ok }).then(check); },
    answers: function () { return once('answers', function () {
      return sess().then(function (s) {
        if (!s) return [];
        return sb.from('answers').select('lesson_id,q,correct,at').eq('user_id', s.user.id).order('at', { ascending: true }).limit(5000).then(function (r) {
          return (check(r) || []).map(function (x) { return { id: x.lesson_id, q: x.q, ok: x.correct, at: x.at }; });
        });
      });
    }); },
    activity: function () { return once('activity', function () {
      return sess().then(function (s) {
        if (!s) return [];
        return sb.from('activity').select('day').eq('user_id', s.user.id).then(function (r) { return (check(r) || []).map(function (x) { return x.day; }); });
      });
    }); },
    touch: function () { delete memo.activity; return sb.from('activity').upsert({ user_id: cur.id, day: today() }, { onConflict: 'user_id,day' }).then(check); },
    rating: function (id) { return sb.from('ratings').select('stars').eq('user_id', cur.id).eq('lesson_id', id).maybeSingle().then(function (r) { return (r.data && r.data.stars) || 0; }); },
    setRating: function (id, n) { return sb.from('ratings').upsert({ user_id: cur.id, lesson_id: id, stars: n, updated_at: nowIso() }).then(check); }
  };

  var B = live ? Live : Local;

  /* The page stays blank until its data has loaded, so it never shows a half-built layout that then jumps. */
  var inflight = 0, shown = false;
  function reveal() { if (shown) return; shown = true; document.documentElement.classList.remove('dm-wait'); }
  function settle() { setTimeout(function () { if (!inflight) reveal(); }, 0); }
  function track(p) { inflight++; var d = function () { inflight--; settle(); }; p.then(d, d); return p; }

  /* ---------- public API ---------- */
  var DM = {
    live: live, sections: sections, lessons: flat, find: find, available: available, today: today,
    user: function () { return track(B.user().then(function (u) { cur = u; return u; })); },
    guard: function () {
      return DM.user().then(function (u) {
        if (!u) { location.replace('./'); return new Promise(function () {}); }
        return u;
      });
    },
    signUp: function (a) { return B.signUp(a); },
    signIn: function (a) { return B.signIn(a); },
    signOut: function () { return B.signOut(); },
    sendReset: function (e) { return B.sendReset(e); },
    updatePassword: function (p) { return B.updatePassword(p); },
    verifyPassword: function (p) { return B.verifyPassword(p); },
    updateProfile: function (p) { return B.updateProfile(p); },
    setReminders: function (r) { return B.setReminders(r); },
    deleteAccount: function () { return B.deleteAccount(); },
    progress: function () { return track(B.progress()); },
    activity: function () { return track(B.activity()); },
    logAnswer: function (id, q, ok) { return B.logAnswer(id, q, ok); },
    answers: function () { return track(B.answers()); },
    touch: function () { return B.touch(); },
    rating: function (id) { return B.rating(id); },
    setRating: function (id, n) { return B.setRating(id, n); },

    markViewed: function (id) {
      return B.progress().then(function (all) {
        var r = all[id] || { best: null, total: null, mastered: false };
        r.viewedAt = nowIso(); r.updatedAt = nowIso();
        return B.saveProgress(id, r);
      }).then(function () { return B.touch(); });
    },
    saveQuiz: function (id, score, total) {
      return B.progress().then(function (all) {
        var r = all[id] || { best: null, total: null, mastered: false, viewedAt: nowIso() };
        var pass = score * 3 >= total * 2;
        if (r.best === null || r.best === undefined || score >= r.best) { r.best = score; r.total = total; }
        r.mastered = !!(r.mastered || pass); r.updatedAt = nowIso();
        return B.saveProgress(id, r).then(function () { return { mastered: r.mastered, pass: pass }; });
      }).then(function (res) { return B.touch().then(function () { return res; }); });
    },

    /* derived state used by the dashboard and library */
    summary: function (progress) {
      var av = available();
      var mastered = av.filter(function (l) { return progress[l.id] && progress[l.id].mastered; });
      var practiced = av.filter(function (l) { return progress[l.id] && progress[l.id].best !== null && progress[l.id].best !== undefined; });
      var review = practiced.filter(function (l) { return !progress[l.id].mastered; });
      var viewed = av.filter(function (l) { return progress[l.id] && !progress[l.id].mastered && progress[l.id].viewedAt; })
        .sort(function (a, b) { return (progress[b.id].updatedAt || '').localeCompare(progress[a.id].updatedAt || ''); });
      var resume = viewed[0] || av.filter(function (l) { return !(progress[l.id] && progress[l.id].mastered); })[0] || null;
      var started = av.some(function (l) { return progress[l.id] && (progress[l.id].viewedAt || progress[l.id].best !== null); });
      var next = null;
      if (resume) {
        var i = av.indexOf(resume);
        next = av.slice(i + 1).filter(function (l) { return !(progress[l.id] && progress[l.id].mastered); })[0] || null;
      }
      return { mastered: mastered, practiced: practiced, review: review, resume: resume, next: next, started: started };
    },
    /* Accuracy by category and concept, plus the weakest spots among the most recent answers. */
    FOCUS_WINDOW: 30,
    analyze: function (answers) {
      var bySec = {}, W = DM.FOCUS_WINDOW;
      function tally(list) {
        var t = {};
        list.forEach(function (a) {
          var l = find(a.id); if (!l || l.soon) return;
          var x = t[l.id] || (t[l.id] = { l: l, n: 0, c: 0 }); x.n++; if (a.ok) x.c++;
        });
        return t;
      }
      var all = tally(answers);
      Object.keys(all).forEach(function (id) {
        var x = all[id], s = bySec[x.l.sec.id] || (bySec[x.l.sec.id] = { sec: x.l.sec, n: 0, c: 0, lessons: [] });
        s.n += x.n; s.c += x.c; s.lessons.push(x);
      });
      function weakFirst(a, b) { return (a.c / a.n) - (b.c / b.n) || b.n - a.n; }
      var cats = Object.keys(bySec).map(function (k) {
        var s = bySec[k]; s.lessons.sort(weakFirst); s.pct = Math.round(s.c / s.n * 100); return s;
      }).sort(weakFirst);
      var recent = answers.slice(-W), rt = tally(recent);
      var items = Object.keys(rt).map(function (k) { return rt[k]; }).filter(function (x) { return x.c < x.n; }).sort(weakFirst).slice(0, 3);
      items.forEach(function (x) { x.pct = Math.round(x.c / x.n * 100); });
      var ids = {}; items.forEach(function (x) { ids[x.l.id] = 1; });
      var missed = recent.filter(function (a) { return !a.ok && ids[a.id]; });
      return { cats: cats, focus: { window: recent.length, items: items, missed: missed } };
    },
    /* Builds a practice set from the questions someone missed, topped up from the same lessons. */
    focusQuestions: function (focus, max) {
      max = max || 6;
      var out = [], seen = {};
      function add(l, i) { var k = l.id + ':' + i; if (seen[k] || out.length >= max || !l.quiz[i]) return; seen[k] = 1; out.push(Object.assign({}, l.quiz[i], { lid: l.id, qi: i })); }
      focus.missed.forEach(function (a) { var l = find(a.id); if (l) add(l, a.q); });
      for (var i = 0; i < 3; i++) focus.items.forEach(function (x) { add(x.l, i); });
      return out;
    },
    sectionDone: function (s, progress) {
      return s.lessons.every(function (l) { return !l.soon && progress[l.id] && progress[l.id].mastered; });
    },
    sectionMastered: function (s, progress) {
      return s.lessons.filter(function (l) { return progress[l.id] && progress[l.id].mastered; }).length;
    },
    streak: function (days) {
      var set = {}; days.forEach(function (d) { set[d] = 1; });
      var d = new Date(); var n = 0;
      if (!set[d.toLocaleDateString('en-CA')]) d.setDate(d.getDate() - 1);
      while (set[d.toLocaleDateString('en-CA')]) { n++; d.setDate(d.getDate() - 1); }
      return n;
    },
    esc: function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); },
    friendly: function (e) {
      var m = (e && e.message) || 'Something went wrong. Please try again.';
      if (/Invalid login/i.test(m)) return 'That email or password is not right.';
      if (/already registered|already been registered/i.test(m)) return 'An account with that email already exists. Try logging in.';
      if (/Email not confirmed/i.test(m)) return 'Please confirm your email first. Check your inbox for the link.';
      if (/rate limit/i.test(m)) return 'Too many tries. Please wait a minute and try again.';
      return m;
    },
    page: function (fn) {
      document.addEventListener('DOMContentLoaded', function () {
        var out = document.querySelector('.logout a');
        if (out) out.addEventListener('click', function (e) { e.preventDefault(); DM.signOut().then(function () { location.href = './'; }); });
        fn();
        settle();
      });
    }
  };
  window.DM = DM;
  /* Start loading the signed-in user's data right away, before the page script runs. */
  var pg = document.body && document.body.getAttribute('data-page');
  if (live && /^(dashboard|learn|progress|lesson|quiz|settings)$/.test(pg || '')) { DM.user(); if (pg !== 'settings') DM.progress(); if (pg === 'dashboard') DM.activity(); if (pg === 'progress') DM.answers(); }
})();

/* Show a readable message instead of a blank page if loading data fails. */
window.addEventListener('unhandledrejection', function (e) {
  var r = e.reason || {}, msg = r.message || String(r);
  var host = document.querySelector('main') || document.body;
  if (host.querySelector('.load-error')) return;
  var d = document.createElement('p');
  d.className = 'load-error msg err';
  d.style.cssText = 'margin:24px 0;padding:16px 20px;background:#FDE8EC;border-radius:16px;font-size:15px;line-height:1.5';
  d.textContent = 'Something went wrong loading your data: ' + msg + (/relation|schema cache|does not exist|Could not find/i.test(msg) ? ' (The database tables look like they are missing. Run supabase/schema.sql in the Supabase SQL Editor.)' : '');
  host.insertBefore(d, host.firstChild);
});
