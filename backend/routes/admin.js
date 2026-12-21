const router = require('express').Router();
const { protect, authorize } = require('../middleware/auth');
const {
    getStats, getPendingIdeas, approveIdea, approveResource, verifyMentor, getFeedbacks
} = require('../controllers/adminController');

router.use(protect, authorize('admin'));
router.get('/stats', getStats);
router.get('/ideas/pending', getPendingIdeas);
router.put('/ideas/:id/approve', approveIdea);
router.put('/resources/:id/approve', approveResource);
router.put('/mentors/:id/verify', verifyMentor);
router.get('/feedbacks', getFeedbacks);

module.exports = router;