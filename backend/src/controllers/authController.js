const crypto = require('crypto');
const store = require('../config/store');

const hash = (pw) => crypto.createHash('sha256').update(String(pw)).digest('hex');
const pub = (u) => ({ id: u.id, name: u.name, email: u.email, role: u.role, studentId: u.studentId, department: u.department, semester: u.semester, campus: u.campus, phone: u.phone });

// Register a new user (stored in-memory in this demo version)
exports.register = (req, res) => {
  const { name, email, password, role, studentId, department, semester, campus, phone } = req.body || {};
  if (!name || !email || !password) return res.status(400).json({ error: 'name, email and password are required' });
  const em = email.toLowerCase();
  if (store.users.find((u) => u.email === em)) return res.status(409).json({ error: 'Email already registered' });
  const user = { id: 'u' + Date.now(), name, email: em, passwordHash: hash(password), role: role || 'student', studentId: studentId || '', department: department || '', semester: semester || '', campus: campus || '', phone: phone || '' };
  store.users.push(user);
  store.notifications.push({ id: 'n' + Date.now(), recipient: em, title: 'Welcome', message: 'Your account is ready.', read: false });
  res.status(201).json(pub(user));
};

// Login. Dummy seeded users have no password set (demo mode: any
// non-empty password is accepted). Registered users are checked
// against a SHA-256 hash. Production must use bcrypt + JWT.
exports.login = (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'email and password are required' });
  const user = store.users.find((u) => u.email === email.toLowerCase());
  if (!user) return res.status(401).json({ error: 'No account found for this email' });
  if (user.passwordHash && user.passwordHash !== hash(password)) return res.status(401).json({ error: 'Incorrect password' });
  res.json(pub(user));
};

// Update profile + password
exports.updateMe = (req, res) => {
  const { email, currentPassword, newPassword, name, phone, department, semester, campus } = req.body || {};
  if (!email) return res.status(400).json({ error: 'email is required' });
  const user = store.users.find((u) => u.email === email.toLowerCase());
  if (!user) return res.status(404).json({ error: 'No account found for this email' });
  if (name) user.name = name;
  if (phone) user.phone = phone;
  if (department !== undefined) user.department = department;
  if (semester !== undefined) user.semester = semester;
  if (campus !== undefined) user.campus = campus;
  if (currentPassword && newPassword) {
    if (user.passwordHash && user.passwordHash !== hash(currentPassword)) return res.status(401).json({ error: 'Current password is incorrect' });
    if (String(newPassword).length < 6) return res.status(400).json({ error: 'New password must be at least 6 characters' });
    user.passwordHash = hash(newPassword);
  } else if (currentPassword && !newPassword) {
    return res.status(400).json({ error: 'newPassword is required to change password' });
  }
  res.json({ ...pub(user), updated: true });
};
