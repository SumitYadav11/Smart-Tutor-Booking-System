const express = require('express');
const {
  createBooking,
  getUserBookings,
  getAllBookings,
  updateBooking,
  cancelBooking
} = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, createBooking);
router.get('/user/my-bookings', protect, getUserBookings);
router.get('/', protect, getAllBookings);
router.put('/:id', protect, updateBooking);
router.delete('/:id', protect, cancelBooking);

module.exports = router;
