// Shared frontend <-> backend helper for the MUET Integrated Safety Framework.
// All pages include this file (via <script src="../api.js"></script> or ./api.js
// depending on folder) to talk to the Express + MongoDB backend.
//
// NOTE: the backend must be running (see backend/README.md) for DB-backed features.
// If the backend is unreachable, pages fall back to localStorage demo mode so the
// UI still works offline during demos.

(function () {
  var BASE = (window.__API_BASE__) || 'http://localhost:5000';

  async function req(method, path, body) {
    var opts = {
      method: method,
      headers: body ? { 'Content-Type': 'application/json' } : {}
    };
    if (body) opts.body = JSON.stringify(body);
    var res = await fetch(BASE + path, opts);
    var data = null;
    try { data = await res.json(); } catch (_) {}
    if (!res.ok) {
      var err = new Error((data && data.error) || ('HTTP ' + res.status));
      err.status = res.status;
      err.data = data;
      throw err;
    }
    return data;
  }

  var api = {
    base: BASE,
    get: function (path) { return req('GET', path); },
    post: function (path, body) { return req('POST', path, body); },
    patch: function (path, body) { return req('PATCH', path, body); },
    // login/register
    login: function (email, password) { return req('POST', '/api/auth/login', { email: email, password: password }); },
    register: function (user) { return req('POST', '/api/auth/register', user); },
    // reports
    reports: function (query) { return req('GET', '/api/reports' + (query ? '?' + query : '')); },
    report: function (id) { return req('GET', '/api/reports/' + id); },
    createReport: function (r) { return req('POST', '/api/reports', r); },
    updateReport: function (id, patch) { return req('PATCH', '/api/reports/' + id, patch); },
    updateMe: function (payload) { return req('PUT', '/api/auth/me', payload); },
    // notifications
    notifications: function (recipient) { return req('GET', '/api/notifications/' + encodeURIComponent(recipient)); },
    health: function () { return req('GET', '/api/health'); }
  };

  // ---- localStorage demo fallbacks (kept so offline demo still runs) ----
  function localStudents() { try { return JSON.parse((localStorage.getItem('students') || '[]')); } catch (_) { return []; } }
  function localReports() { try { return JSON.parse((localStorage.getItem('reports') || '[]')); } catch (_) { return []; } }

  api.isOnline = function () { return typeof window !== 'undefined' && !!window.fetch; };

  var exported = window.Safe = {
    api: api,
    BASE: BASE,
    // session helpers
    currentUser: function () { try { return JSON.parse(localStorage.getItem('currentUser')); } catch (_) { return null; } },
    setUser: function (u) { localStorage.setItem('currentUser', JSON.stringify(u)); },
    clearUser: function () { localStorage.removeItem('currentUser'); },
    // legacy aliases the student pages used
    currentStudent: function () {
      var u = api.currentUser();
      if (u) return { name: u.name, email: u.email, studentId: u.studentId || '' };
      try { return JSON.parse(localStorage.getItem('currentStudent')); } catch (_) { return null; }
    },
    setStudent: function (s) { localStorage.setItem('currentStudent', JSON.stringify(s)); api.setUser && 0; }
  };

  // expose shortcut too
  window.SafeApi = api;
  window.SafeUI = exported;
})();