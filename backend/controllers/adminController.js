const User = require('../models/User');
const Mentor = require('../models/Mentor');
const BusinessIdea = require('../models/BusinessIdea');
const Resource = require('../models/Resource');
const Feedback = require('../models/Feedback');
const Progress = require('../models/Progress');

exports.getStats = async (req, res) => {
    const [users, mentors, ideas, resources, feedbacks, progress] = await Promise.all([
        User.countDocuments(),
        Mentor.countDocuments(),
        BusinessIdea.countDocuments(),
        Resource.countDocuments(),
        Feedback.countDocuments(),
        Progress.countDocuments()
    ]);
    const completed = await Progress.countDocuments({ isCompleted: true });
    res.json({
        success: true,
        stats: { users, mentors, ideas, resources, feedbacks, progress, completionRate: progress ? Math.round((completed / progress) * 100) : 0 }
    });
};

exports.getPendingIdeas = async (req, res) => {
    const ideas = await BusinessIdea.find({ isApproved: false }).populate('requiredSkills').populate('createdBy', 'name email');
    res.json({ success: true, ideas });
};

exports.approveIdea = async (req, res) => {
    const idea = await BusinessIdea.findByIdAndUpdate(req.params.id, { isApproved: true }, { new: true });
    res.json({ success: true, idea });
};

exports.approveResource = async (req, res) => {
    const resource = await Resource.findByIdAndUpdate(req.params.id, { isApproved: true }, { new: true });
    res.json({ success: true, resource });
};

exports.verifyMentor = async (req, res) => {
    const mentor = await Mentor.findByIdAndUpdate(req.params.id, { isVerified: true }, { new: true });
    res.json({ success: true, mentor });
};

exports.getFeedbacks = async (req, res) => {
    const feedbacks = await Feedback.find().populate('user', 'name email').sort('-createdAt');
    res.json({ success: true, feedbacks });
};