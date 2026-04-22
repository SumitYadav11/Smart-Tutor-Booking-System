const Feedback = require('../models/Feedback');
const Tutor = require('../models/Tutor');
const Booking = require('../models/Booking');

// Create feedback
exports.createFeedback = async (req, res) => {
  try {
    const { bookingId, rating, comments, attendance, wouldRecommend } = req.body;

    // Get booking details
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Create feedback
    const feedback = await Feedback.create({
      bookingId,
      studentId: req.userId,
      tutorId: booking.tutorId,
      rating,
      comments,
      attendance,
      wouldRecommend
    });

    // Update tutor rating
    const allFeedback = await Feedback.find({ tutorId: booking.tutorId });
    const avgRating = allFeedback.reduce((sum, f) => sum + f.rating, 0) / allFeedback.length;

    await Tutor.findByIdAndUpdate(
      booking.tutorId,
      {
        rating: avgRating.toFixed(1),
        reviews: allFeedback.length
      }
    );

    // Update booking status
    await Booking.findByIdAndUpdate(bookingId, { status: 'completed' });

    const populatedFeedback = await feedback.populate([
      { path: 'studentId', select: 'name email' },
      { path: 'tutorId', select: 'subject' }
    ]);

    res.status(201).json({
      message: 'Feedback submitted successfully',
      feedback: populatedFeedback
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get feedback for tutor
exports.getTutorFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.find({ tutorId: req.params.tutorId })
      .populate('studentId', 'name')
      .sort({ createdAt: -1 });

    res.json(feedback);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user's feedback
exports.getUserFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.find({ studentId: req.userId })
      .populate('tutorId', 'subject')
      .sort({ createdAt: -1 });

    res.json(feedback);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all feedback (admin)
exports.getAllFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.find()
      .populate('studentId', 'name email')
      .populate('tutorId', 'subject')
      .sort({ createdAt: -1 });

    res.json(feedback);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update feedback
exports.updateFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!feedback) {
      return res.status(404).json({ message: 'Feedback not found' });
    }

    res.json(feedback);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete feedback
exports.deleteFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.findByIdAndDelete(req.params.id);
    if (!feedback) {
      return res.status(404).json({ message: 'Feedback not found' });
    }

    res.json({ message: 'Feedback deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
