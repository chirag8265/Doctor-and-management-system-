const Prescription = require('../models/Prescription');

// @desc    Create a prescription
// @route   POST /api/prescriptions
// @access  Private (Doctor)
const createPrescription = async (req, res) => {
  try {
    const { patientId, medicines, notes } = req.body;

    const prescription = new Prescription({
      doctorId: req.user._id,
      patientId,
      medicines,
      notes
    });

    const createdPrescription = await prescription.save();
    res.status(201).json(createdPrescription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get prescriptions for a patient
// @route   GET /api/prescriptions/:patientId
// @access  Private
const getPrescriptions = async (req, res) => {
  try {
    const { patientId } = req.params;

    // Make sure patient is only getting their own prescriptions, or doctor is the one fetching
    if (req.user.role === 'patient' && req.user._id.toString() !== patientId) {
      return res.status(403).json({ message: 'Not authorized to view these prescriptions' });
    }

    const prescriptions = await Prescription.find({ patientId }).populate('doctorId', 'name email specialization');
    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createPrescription, getPrescriptions };
