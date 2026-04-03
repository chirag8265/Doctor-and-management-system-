const Appointment = require('../models/Appointment');

// @desc    Create an appointment
// @route   POST /api/appointments
// @access  Private (Patient)
const createAppointment = async (req, res) => {
  try {
    const { doctorId, date, time } = req.body;
    
    // Create appointment
    const appointment = new Appointment({
      patientId: req.user._id,
      doctorId,
      date,
      time,
      status: 'pending'
    });

    const createdAppointment = await appointment.save();
    res.status(201).json(createdAppointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get appointments for the logged in user (Doctor or Patient)
// @route   GET /api/appointments
// @access  Private
const getUserAppointments = async (req, res) => {
  try {
    let appointments;
    if (req.user.role === 'doctor') {
      appointments = await Appointment.find({ doctorId: req.user._id })
        .populate('patientId', 'name email')
        .sort({ date: 1 });
    } else {
      appointments = await Appointment.find({ patientId: req.user._id })
        .populate('doctorId', 'name email')
        .sort({ date: 1 });
    }
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update appointment status (Approve/Reject)
// @route   PUT /api/appointments/:id
// @access  Private (Doctor)
const updateAppointmentStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const appointment = await Appointment.findById(req.params.id);

    if (appointment) {
      if (appointment.doctorId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
         return res.status(403).json({ message: 'Not authorized to update this appointment' });
      }

      appointment.status = status;
      const updatedAppointment = await appointment.save();
      res.json(updatedAppointment);
    } else {
      res.status(404).json({ message: 'Appointment not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createAppointment, getUserAppointments, updateAppointmentStatus };
