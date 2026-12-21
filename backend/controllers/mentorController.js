const Mentor = require('../models/Mentor');
const User = require('../models/User');

exports.listMentors = async (req, res) => {
    const mentors = await Mentor.find({ isVerified: true })
        .populate('user', 'name email location bio')
        .sort('-rating');
    res.json({ success: true, mentors });
};

exports.getMentor = async (req, res) => {
    const mentor = await Mentor.findById(req.params.id).populate('user', 'name email location bio');
    if (!mentor) return res.status(404).json({ success: false, message: 'Mentor not found' });
    res.json({ success: true, mentor });
};

exports.registerMentor = async (req, res) => {
    try {
        const existing = await Mentor.findOne({ user: req.user._id });
        if (existing) return res.status(400).json({ success: false, message: 'Already registered as mentor' });
        const mentor = await Mentor.create({ ...req.body, user: req.user._id });
        await User.findByIdAndUpdate(req.user._id, { role: 'mentor' });
        res.status(201).json({ success: true, mentor });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

exports.updateMentor = async (req, res) => {
    try {
        const mentor = await Mentor.findOneAndUpdate(
            { user: req.user._id },
            req.body,
            { new: true }
        );
        res.json({ success: true, mentor });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};