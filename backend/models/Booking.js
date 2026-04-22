const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  tutorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Tutor',
    required: true
  },
  date: {
    type: Date,
    required: [true, 'Please provide session date']
  },
  time: {
    type: String,
    required: [true, 'Please provide session time']
  },
  subject: {
    type: String,
    required: [true, 'Please specify subject']
  },
  duration: {
    type: Number,
    required: [true, 'Please specify duration'],
    default: 1
  },
  notes: {
    type: String
  },
  status: {
    type: String,
    enum: ['scheduled', 'completed', 'cancelled'],
    default: 'scheduled'
  },
  amount: {
    type: Number
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Booking', bookingSchema);
