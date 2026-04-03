const express = require('express');
const router = express.Router();
const { createAppointment, getUserAppointments, updateAppointmentStatus } = require('../controllers/appointmentController');
const { protect } = require('../middleware/authMiddleware');
const { role } = require('../middleware/roleMiddleware');

router.route('/')
  .post(protect, role('patient'), createAppointment)
  .get(protect, getUserAppointments);

router.route('/:id')
  .put(protect, role('doctor', 'admin'), updateAppointmentStatus);

module.exports = router;
