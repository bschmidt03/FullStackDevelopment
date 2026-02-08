// Bring in the DB connection and the Trip schema
const Mongoose = require('./db');
const Trip = require('./travlr');

// Add this debug line
console.log('Trip model:', Trip);
console.log('Trip.deleteMany:', typeof Trip.deleteMany);

// Read seed data from json file
const fs = require('fs');
const trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'));

// Delete any existing records, then insert seed data
const seedDB = async () => {
  try {
    // Wait for the connection to be ready
    if (Mongoose.connection.readyState !== 1) {
      await new Promise((resolve) => {
        Mongoose.connection.once('connected', resolve);
      });
    }
    
    console.log('Starting seed...');
    await Trip.deleteMany({});
    console.log('Old data deleted');
    
    await Trip.insertMany(trips);
    console.log('New data inserted');
    
  } catch (err) {
    console.error('Error seeding database:', err);
    process.exit(1);
  }
};

// Close the MongoDB connection and exit
seedDB().then(async () => {
  console.log('Seed complete, closing connection...');
  await Mongoose.connection.close();
  process.exit(0);
});