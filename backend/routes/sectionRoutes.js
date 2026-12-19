const express = require('express');
const router = express.Router({ mergeParams: true });
const { createSection, updateSection, deleteSection } = require('../controllers/sectionController');
const { createLesson } = require('../controllers/lessonController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.post('/', protect, authorize('instructor', 'admin'), createSection);
router.post('/:sectionId/lessons', protect, authorize('instructor', 'admin'), createLesson);
router.put('/:id', protect, authorize('instructor', 'admin'), updateSection);
router.delete('/:id', protect, authorize('instructor', 'admin'), deleteSection);

module.exports = router;
