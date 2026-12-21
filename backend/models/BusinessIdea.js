const mongoose = require('mongoose');

const businessIdeaSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    requiredSkills: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Skill' }],
    interests: [{ type: String }],
    difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
    estimatedStartupCost: { type: Number, required: true },
    estimatedMonthlyIncome: { type: Number },
    timeToStart: { type: String, default: '2-4 weeks' },
    tags: [{ type: String }],
    imageUrl: { type: String },
    roadmap: { type: mongoose.Schema.Types.ObjectId, ref: 'Roadmap' },
    isApproved: { type: Boolean, default: false },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('BusinessIdea', businessIdeaSchema);