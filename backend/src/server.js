const express = require('express');
const cors = require('cors');
const path = require('path');
const { connectDB } = require('./config/db');
const { seed } = require('./config/seed');

const authRoutes = require('./routes/authRoutes');
const reportRoutes = require('./routes/reportRoutes');
const notificationRoutes = require('./routes/notificationRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// health
app.get('/api/health', (req, res) => res.json({ status: 'ok', mode: 'demo-dummy-data' }));

app.use('/api/auth', authRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/notifications', notificationRoutes);

// Serve the frontend pages from one origin so all panels share
// the same localStorage bus (real-time cross-panel sync) and there
// are no CORS issues. platform folder = ../../ from this file.
const platformDir = path.resolve(__dirname, '..', '..');
// Never cache HTML/JS/CSS so code changes are always picked up on refresh
// (avoids stale frontend after we ship fixes).
app.use(express.static(platformDir, {
  setHeaders: (res) => {
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.set('Pragma', 'no-cache');
    res.set('Expires', '0');
  }
}));

// start only after DB connects
(async function start() {
  await connectDB();
  await seed();
  app.listen(PORT, () => {
    console.log('Backend running -> http://localhost:' + PORT);
    console.log('Frontend served -> http://localhost:' + PORT + '/index.html');
  });
})();