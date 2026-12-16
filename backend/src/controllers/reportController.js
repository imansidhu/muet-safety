const store = require('../config/store');

function makeCaseId() {
  let id;
  do { id = 'AH-' + (1000 + Math.floor(Math.random() * 8999)); }
  while (store.reports.find((r) => r.caseId === id));
  return id;
}
const notify = (recipient, title, message) =>
  store.notifications.push({ id: 'n' + Date.now() + Math.random(), recipient, title, message, read: false });

// GET /api/reports?status=&queue=&student=
exports.list = (req, res) => {
  const { status, queue, student } = req.query;
  let out = store.reports;
  if (status) out = out.filter((r) => r.status === status);
  if (student) out = out.filter((r) => r.studentEmail === student || r.studentId === student);
  if (queue === 'police') out = out.filter((r) => r.decision === 'police');
  if (queue === 'rescue') out = out.filter((r) => r.decision === 'rescue');
  res.json(out);
};

// POST /api/reports
exports.create = (req, res) => {
  const { studentEmail, studentId, studentName, anon, title, category, location, details, priority, evidence } = req.body || {};
  if (!title && !category) return res.status(400).json({ error: 'A complaint category or title is required' });
  const report = {
    caseId: makeCaseId(),
    studentEmail: anon ? '' : (studentEmail || ''),
    studentId: anon ? 'ANON-' + Math.random().toString(36).substring(2, 8).toUpperCase() : (studentId || ''),
    studentName: anon ? 'Anonymous' : (studentName || 'Anonymous'),
    anon: !!anon,
    title: title || category,
    category: category || title,
    location: location || 'Campus',
    details: details || '',
    evidence: evidence || [],
    priority: ['critical', 'high', 'medium', 'low'].includes(priority) ? priority : 'medium',
    status: 'New',
    history: [{ status: 'New', by: 'Student Portal', at: new Date() }],
    reportedAt: new Date()
  };
  store.reports.unshift(report);
  notify('committee@example.edu', 'New report filed', report.caseId + ' is waiting for review.');
  res.status(201).json(report);
};

// GET /api/reports/:id (by caseId)
exports.one = (req, res) => {
  const report = store.reports.find((r) => r.caseId === req.params.id);
  if (!report) return res.status(404).json({ error: 'Report not found' });
  res.json(report);
};

// PATCH /api/reports/:id { status, decision, note, by, assignedOfficer, assignedCounselor }
exports.update = (req, res) => {
  const report = store.reports.find((r) => r.caseId === req.params.id);
  if (!report) return res.status(404).json({ error: 'Report not found' });
  const { status, decision, note, by, assignedOfficer, assignedCounselor, resolvedBy } = req.body || {};
  report.history = report.history || [];
  if (status && status !== report.status) {
    report.history.push({ status, at: new Date(), by: by || 'System' });
    report.status = status;
  }
  if (decision) report.decision = decision;
  if (assignedOfficer) report.assignedOfficer = assignedOfficer;
  if (assignedCounselor) report.assignedCounselor = assignedCounselor;
  if (resolvedBy) report.resolvedBy = resolvedBy;
  if (note) report.history.push({ status: 'Note', note, by: by || 'System', at: new Date() });
  if (decision === 'police') notify('police', 'Case status update', report.caseId + ' is now ' + report.status + '.');
  if (decision === 'rescue') notify('rescue', 'Case status update', report.caseId + ' is now ' + report.status + '.');
  if (status && report.studentEmail) notify(report.studentEmail, 'Case status update', report.caseId + ' is now ' + status + '.');
  res.json(report);
};
