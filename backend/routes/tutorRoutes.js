const express = require('express');
const {
  getAllTutors,
  getTutor,
  createTutor,
  updateTutor,
  deleteTutor
} = require('../controllers/tutorController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getAllTutors);
router.get('/:id', getTutor);
router.post('/', protect, createTutor);
router.put('/:id', protect, updateTutor);
router.delete('/:id', protect, deleteTutor);

module.exports = router;
