// Demo version: no database connection is made and no connection
// string is stored in this repo. Data comes from dummyData.json
// via the in-memory store. To use MongoDB, provide your own
// MONGO_URI through the environment (never commit it).
async function connectDB() {
  console.log('Demo mode: using in-memory dummy data (no database).');
  return true;
}
module.exports = { connectDB };
