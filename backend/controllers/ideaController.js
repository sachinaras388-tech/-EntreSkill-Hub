const BusinessIdea = require('../models/BusinessIdea');

exports.getAllIdeas = async (req, res) => {
    const { category, difficulty, search } = req.query;
    const query = { isApproved: true };
    if (category) query.category = category;
    if (difficulty) query.difficulty = difficulty;
    if (search) query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
    ];
    const ideas = await BusinessIdea.find(query)
        .populate('requiredSkills')
        .populate('roadmap')
        .sort('-createdAt');
    res.json({ success: true, ideas });
};

exports.getIdea = async (req, res) => {
    const idea = await BusinessIdea.findById(req.params.id)
        .populate('requiredSkills')
        .populate({ path: 'roadmap', populate: { path: 'steps.resources' } });
    if (!idea) return res.status(404).json({ success: false, message: 'Idea not found' });
    res.json({ success: true, idea });
};