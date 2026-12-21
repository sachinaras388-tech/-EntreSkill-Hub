const User = require('../models/User');
const Skill = require('../models/Skill');
const BusinessIdea = require('../models/BusinessIdea');

exports.getSkills = async (req, res) => {
    const skills = await Skill.find({ isActive: true }).sort('category name');
    res.json({ success: true, skills });
};

exports.updateProfile = async (req, res) => {
    try {
        const { name, phone, location, bio, skills, interests } = req.body;
        const update = { name, phone, location, bio, interests };
        if (skills) update.skills = skills;
        if (skills && skills.length > 0) update.profileCompleted = true;
        const user = await User.findByIdAndUpdate(req.user._id, update, { new: true })
            .populate('skills')
            .select('-password');
        res.json({ success: true, user });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

exports.getRecommendations = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).populate('skills');
        const skillIds = user.skills.map((s) => s._id.toString());
        const allIdeas = await BusinessIdea.find({ isApproved: true }).populate('requiredSkills');
        const scored = allIdeas.map((idea) => {
            const ideaSkillIds = idea.requiredSkills.map((s) => s._id.toString());
            const matched = ideaSkillIds.filter((id) => skillIds.includes(id));
            const skillScore = ideaSkillIds.length
                ? (matched.length / ideaSkillIds.length) * 60
                : 0;
            const interestMatched = idea.interests.filter((i) =>
                user.interests.map((x) => x.toLowerCase()).includes(i.toLowerCase())
            ).length;
            const interestScore = idea.interests.length
                ? (interestMatched / idea.interests.length) * 40
                : 0;
            return { idea, score: Math.round(skillScore + interestScore) };
        });
        scored.sort((a, b) => b.score - a.score);
        res.json({
            success: true,
            recommendations: scored.slice(0, 10).map((s) => ({ ...s.idea.toObject(), matchScore: s.score }))
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

exports.toggleBookmark = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        const ideaId = req.params.id;
        const idx = user.bookmarks.findIndex((b) => b.toString() === ideaId);
        if (idx > -1) user.bookmarks.splice(idx, 1);
        else user.bookmarks.push(ideaId);
        await user.save();
        res.json({ success: true, bookmarks: user.bookmarks });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};