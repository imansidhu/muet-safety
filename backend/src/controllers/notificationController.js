const store = require('../config/store');

exports.list = (req, res) => {
  res.json(store.notifications.filter((n) => n.recipient === req.params.recipient));
};
exports.create = (req, res) => {
  const { title, message } = req.body || {};
  if (!title) return res.status(400).json({ error: 'title is required' });
  const n = { id: 'n' + Date.now(), recipient: req.params.recipient, title, message: message || '', read: false };
  store.notifications.push(n);
  res.status(201).json(n);
};
exports.markRead = (req, res) => {
  const n = store.notifications.find((x) => x.id === req.params.nid && x.recipient === req.params.recipient);
  if (!n) return res.status(404).json({ error: 'Notification not found' });
  n.read = true;
  res.json(n);
};
exports.unreadCount = (recipient) =>
  store.notifications.filter((n) => n.recipient === recipient && !n.read).length;
