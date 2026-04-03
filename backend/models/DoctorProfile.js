const mongoose = require('mongoose');

const doctorProfileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  specialization: {
    type: String,
    required: true,
  },
  experience: {
    type: Number,
    required: true, // in years
  },
  fees: {
    type: Number,
    required: true,
  },
  availability: [{
    day: { type: String }, // e.g., 'Monday'
    startTime: { type: String }, // e.g., '09:00'
    endTime: { type: String } // e.g., '17:00'
  }]
}, { timestamps: true });

module.exports = mongoose.model('DoctorProfile', doctorProfileSchema);
