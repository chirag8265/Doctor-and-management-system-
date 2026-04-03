const express = require('express');
const router = express.Router();
const { getDoctors, getDoctorById } = require('../controllers/doctorController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getDoctors);
router.get('/:id', protect, getDoctorById);

module.exports = router;
