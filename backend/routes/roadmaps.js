const router = require('express').Router();
const { protect } = require('../middleware/auth');
const {
    getRoadmap, startRoadmap, updateProgress, myProgress
} = require('../controllers/roadmapController');

router.get('/my/progress', protect, myProgress);
router.get('/:id', protect, getRoadmap);
router.post('/:id/start', protect, startRoadmap);
router.put('/:id/progress', protect, updateProgress);

module.exports = router;