const router = require('express').Router();
const { protect } = require('../middleware/auth');
const {
    listMentors, getMentor, registerMentor, updateMentor
} = require('../controllers/mentorController');

router.get('/', listMentors);
router.get('/:id', getMentor);
router.post('/register', protect, registerMentor);
router.put('/me', protect, updateMentor);

module.exports = router;