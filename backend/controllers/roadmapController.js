const Roadmap = require('../models/Roadmap');
const Progress = require('../models/Progress');

exports.getRoadmap = async (req, res) => {
    const roadmap = await Roadmap.findById(req.params.id).populate('steps.resources');
    if (!roadmap) return res.status(404).json({ success: false, message: 'Roadmap not found' });
    let progress = await Progress.findOne({ user: req.user._id, roadmap: roadmap._id });
    res.json({ success: true, roadmap, progress });
};

exports.startRoadmap = async (req, res) => {
    const roadmap = await Roadmap.findById(req.params.id);
    if (!roadmap) return res.status(404).json({ success: false, message: 'Roadmap not found' });
    let progress = await Progress.findOne({ user: req.user._id, roadmap: roadmap._id });
    if (!progress) {
        progress = await Progress.create({
            user: req.user._id,
            roadmap: roadmap._id,
            businessIdea: roadmap.businessIdea,
            completedSteps: []
        });
    }
    res.json({ success: true, progress });
};

exports.updateProgress = async (req, res) => {
    try {
        const { completedSteps, checklistItems, notes } = req.body;
        const progress = await Progress.findOne({ user: req.user._id, roadmap: req.params.id });
        if (!progress) return res.status(404).json({ success: false, message: 'Progress not found' });
        if (completedSteps) progress.completedSteps = completedSteps;
        if (checklistItems) progress.checklistItems = checklistItems;
        if (notes !== undefined) progress.notes = notes;
        const roadmap = await Roadmap.findById(req.params.id);
        const total = roadmap.steps.length || 1;
        progress.completionPercentage = Math.round((progress.completedSteps.length / total) * 100);
        progress.isCompleted = progress.completionPercentage === 100;
        progress.lastAccessedAt = new Date();
        await progress.save();
        res.json({ success: true, progress });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

exports.myProgress = async (req, res) => {
    const progress = await Progress.find({ user: req.user._id })
        .populate('roadmap')
        .populate('businessIdea')
        .sort('-lastAccessedAt');
    res.json({ success: true, progress });
};