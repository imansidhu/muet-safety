const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    // 'student' | 'ah' | 'police' | 'rescue'
    role: { type: String, enum: ['student', 'ah', 'police', 'rescue'], default: 'student' },
    studentId: { type: String, trim: true },
    department: { type: String, trim: true },
    semester: { type: String, trim: true },
    campus: { type: String, trim: true },
    phone: { type: String, trim: true },
    createdAt: { type: Date, default: Date.now }
  },
  { collection: 'users' }
);

module.exports = mongoose.model('User', userSchema);