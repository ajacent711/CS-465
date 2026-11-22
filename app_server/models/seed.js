
const mongoose = require('mongoose');
const trips = require('../../data/mongodb-trips.json');

require('./travlr');

const Trip = mongoose.model('trips');

async function seedDatabase() {
  try {
    await mongoose.connect('mongodb://127.0.0.1/travlr');

    await Trip.deleteMany({});
    await Trip.insertMany(trips);

    console.log(`Successfully seeded ${trips.length} trips.`);
  } catch (err) {
    console.error('Database seeding failed:', err);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();
