const router = require('express').Router();
const { protect } = require('../middleware/auth');
const {
    getSkills, updateProfile, getRecommendations, toggleBookmark
} = require('../controllers/userController');

router.get('/skills', getSkills);
router.put('/profile', protect, updateProfile);
router.get('/recommendations', protect, getRecommendations);
router.post('/bookmarks/:id', protect, toggleBookmark);

module.exports = router;