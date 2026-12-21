const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    roadmap: { type: mongoose.Schema.Types.ObjectId, ref: 'Roadmap', required: true },
    businessIdea: { type: mongoose.Schema.Types.ObjectId, ref: 'BusinessIdea' },
    completedSteps: [{ type: Number }],
    checklistItems: [{ type: String }],
    notes: { type: String },
    completionPercentage: { type: Number, default: 0 },
    lastAccessedAt: { type: Date, default: Date.now },
    isCompleted: { type: Boolean, default: false }
}, { timestamps: true });

progressSchema.index({ user: 1, roadmap: 1 }, { unique: true });

module.exports = mongoose.model('Progress', progressSchema);