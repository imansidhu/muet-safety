// Demo data is loaded from dummyData.json into the in-memory store
// at startup (see store.js). Nothing to seed into a real database.
async function seed() {
  console.log('seed: dummy data loaded (in-memory)');
}
module.exports = { seed };
