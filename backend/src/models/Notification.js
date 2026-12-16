const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    // token = user email, or 'police'/'rescue' queue-wide
    recipient: { type: String, required: true, trim: true },
    title: { type: String, required: true },
    message: { type: String, default: '' },
    read: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now }
  },
  { collection: 'notifications' }
);

module.exports = mongoose.model('Notification', notificationSchema);