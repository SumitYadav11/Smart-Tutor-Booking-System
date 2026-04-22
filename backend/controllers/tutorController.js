const Tutor = require('../models/Tutor');

// Get all tutors
exports.getAllTutors = async (req, res) => {
  try {
    const tutors = await Tutor.find().populate('userId', 'name email');
    res.json(tutors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single tutor
exports.getTutor = async (req, res) => {
  try {
    const tutor = await Tutor.findById(req.params.id).populate('userId', 'name email');
    if (!tutor) {
      return res.status(404).json({ message: 'Tutor not found' });
    }
    res.json(tutor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create tutor profile
exports.createTutor = async (req, res) => {
  try {
    const { subject, experience, hourlyRate, bio, avatar } = req.body;

    const tutor = await Tutor.create({
      userId: req.userId,
      subject,
      experience,
      hourlyRate,
      bio,
      avatar
    });

    res.status(201).json(tutor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update tutor profile
exports.updateTutor = async (req, res) => {
  try {
    const tutor = await Tutor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!tutor) {
      return res.status(404).json({ message: 'Tutor not found' });
    }

    res.json(tutor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete tutor
exports.deleteTutor = async (req, res) => {
  try {
    const tutor = await Tutor.findByIdAndDelete(req.params.id);
    if (!tutor) {
      return res.status(404).json({ message: 'Tutor not found' });
    }
    res.json({ message: 'Tutor deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
