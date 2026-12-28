const express = require('express')
const authMiddleware = require('../middleware/auth.middleware')
const bookingController = require('../controllers/booking.controller')

const router = express.Router()

// /api/user/booking
router.post('/user/booking', authMiddleware ,bookingController.bookingController)

// /api/user/getUserBookings
router.get('/user/getUserBookings', authMiddleware,bookingController.getUserBooking)


module.exports = router