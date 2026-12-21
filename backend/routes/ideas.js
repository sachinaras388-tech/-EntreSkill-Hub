const router = require('express').Router();
const { protect } = require('../middleware/auth');
const { getAllIdeas, getIdea } = require('../controllers/ideaController');

router.get('/', getAllIdeas);
router.get('/:id', getIdea);

module.exports = router;