const mongoose = require('mongoose');

// Register the model schema (this file should call mongoose.model(...))
require('../models/travlr');

// Get the registered model
const Trip = mongoose.model('trips');

// GET /api/trips - return all trips
const tripsList = async (req, res) => {
  try {
    const trips = await Trip.find({}).exec();
    return res.status(200).json(trips);
  } catch (err) {
    return res.status(500).json(err);
  }
};

// GET /api/trips/:tripCode - return trip(s) matching code
const tripsFindByCode = async (req, res) => {
  try {
    const trips = await Trip.find({ code: req.params.tripCode }).exec();

    if (!trips || trips.length === 0) {
      return res.status(404).json({ message: 'tripCode not found' });
    }

    return res.status(200).json(trips);
  } catch (err) {
    return res.status(500).json(err);
  }
};

module.exports = {
  tripsList,
  tripsFindByCode
};
