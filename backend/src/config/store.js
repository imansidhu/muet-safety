// Portfolio/demo version: in-memory dummy data store.
// No real database, credentials, or personal data are included in this repo.
// The original design used MongoDB (see src/models/ for the schemas);
// set MONGO_URI in your own environment to wire a real database back in.
const dummy = require('./dummyData.json');

const store = {
  users: JSON.parse(JSON.stringify(dummy.users)),
  reports: JSON.parse(JSON.stringify(dummy.reports)),
  notifications: JSON.parse(JSON.stringify(dummy.notifications))
};

module.exports = store;
