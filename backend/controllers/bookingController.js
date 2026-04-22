const Booking = require('../models/Booking');
const Tutor = require('../models/Tutor');

// Create booking
exports.createBooking = async (req, res) => {
  try {
    const { tutorId, date, time, subject, duration, notes } = req.body;

    // Get tutor hourly rate
    const tutor = await Tutor.findById(tutorId);
    if (!tutor) {
      return res.status(404).json({ message: 'Tutor not found' });
    }

    const amount = tutor.hourlyRate * duration;

    const booking = await Booking.create({
      studentId: req.userId,
      tutorId,
      date,
      time,
      subject,
      duration,
      notes,
      amount
    });

    const populatedBooking = await booking.populate([
      { path: 'studentId', select: 'name email' },
      { path: 'tutorId', select: 'subject experience hourlyRate' }
    ]);

    res.status(201).json({
      message: 'Booking created successfully',
      booking: populatedBooking
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user bookings
exports.getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ studentId: req.userId })
      .populate('tutorId', 'subject experience hourlyRate rating')
      .sort({ date: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all bookings (admin)
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('studentId', 'name email')
      .populate('tutorId', 'subject experience')
      .sort({ date: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update booking status
exports.updateBooking = async (req, res) => {
  try {
    const { status } = req.body;

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Cancel booking
exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: 'cancelled' },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.json({ message: 'Booking cancelled successfully', booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
