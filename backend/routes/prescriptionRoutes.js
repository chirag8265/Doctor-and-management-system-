const express = require('express');
const router = express.Router();
const { createPrescription, getPrescriptions } = require('../controllers/prescriptionController');
const { protect } = require('../middleware/authMiddleware');
const { role } = require('../middleware/roleMiddleware');

router.route('/')
  .post(protect, role('doctor'), createPrescription);

router.route('/:patientId')
  .get(protect, getPrescriptions);

module.exports = router;
