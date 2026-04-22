const express = require('express');
const {
  createFeedback,
  getTutorFeedback,
  getUserFeedback,
  getAllFeedback,
  updateFeedback,
  deleteFeedback
} = require('../controllers/feedbackController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, createFeedback);
router.get('/tutor/:tutorId', getTutorFeedback);
router.get('/user/my-feedback', protect, getUserFeedback);
router.get('/', protect, getAllFeedback);
router.put('/:id', protect, updateFeedback);
router.delete('/:id', protect, deleteFeedback);

module.exports = router;
