const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['platform', 'mentor', 'roadmap', 'resource', 'general'], default: 'general' },
    referenceId: { type: mongoose.Schema.Types.ObjectId },
    rating: { type: Number, min: 1, max: 5 },
    message: { type: String, required: true, maxlength: 1000 },
    status: { type: String, enum: ['pending', 'reviewed', 'resolved'], default: 'pending' }
}, { timestamps: true });

module.exports = mongoose.model('Feedback', feedbackSchema);