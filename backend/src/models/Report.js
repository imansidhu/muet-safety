const mongoose = require('mongoose');

const historyEntrySchema = new mongoose.Schema(
  {
    status: { type: String, required: true },
    note: { type: String },
    by: { type: String },
    at: { type: Date, default: Date.now }
  },
  { _id: false }
);

const reportSchema = new mongoose.Schema(
  {
    // public case id shown to user, e.g. AH-4581
    caseId: { type: String, required: true, unique: true },
    studentId: { type: String, trim: true },
    studentEmail: { type: String, trim: true },
    studentName: { type: String, trim: true },
    anon: { type: Boolean, default: false },
    title: { type: String, trim: true },
    category: { type: String, trim: true },
    location: { type: String, trim: true, default: 'Campus' },
    details: { type: String, trim: true },
    evidence: [{ type: String }],
    priority: { type: String, enum: ['critical', 'high', 'medium', 'low'], default: 'medium' },
    // 'New' | 'Under Review' | 'Forwarded to Police' | 'Referred to Rescue Center'
    // 'Under Investigation' | 'Under Care' | 'Resolved'
    status: { type: String, default: 'New' },
    // routing decision made by AH: 'police' | 'rescue' | 'internal'
    decision: { type: String },
    history: { type: [historyEntrySchema], default: [] },
    assignedOfficer: { type: String },
    assignedCounselor: { type: String },
    resolvedBy: { type: String },
    reportedAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
  },
  { collection: 'reports' }
);

reportSchema.pre('save', function (next) {
  this.updatedAt = new Date();
  next();
});

module.exports = mongoose.model('Report', reportSchema);