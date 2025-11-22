const mongoose = require('mongoose');

const ServiceSchema = new mongoose.Schema({
  service_id: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  type: String,
  category: String,
  rate: {
    type: Number,
    required: true
  },
  min: Number,
  max: Number,
  dripfeed: Boolean,
  refill: Boolean,
  cancel: Boolean,
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Service', ServiceSchema);
