const User = require('../models/User');
const DoctorProfile = require('../models/DoctorProfile');

// @desc    Get all doctors
// @route   GET /api/doctors
// @access  Public/Patient
const getDoctors = async (req, res) => {
  try {
    const doctors = await DoctorProfile.find().populate('userId', 'name email');
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get doctor by ID
// @route   GET /api/doctors/:id
// @access  Public/Patient
const getDoctorById = async (req, res) => {
  try {
    const doctor = await DoctorProfile.findById(req.params.id).populate('userId', 'name email');
    if (doctor) {
      res.json(doctor);
    } else {
      res.status(404).json({ message: 'Doctor not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getDoctors, getDoctorById };
