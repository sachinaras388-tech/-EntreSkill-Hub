const mongoose = require('mongoose');

const mentorSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    expertise: [{ type: String }],
    experienceYears: { type: Number, required: true },
    bio: { type: String, required: true, maxlength: 1000 },
    certifications: [{ type: String }],
    languages: [{ type: String, default: ['English'] }],
    availability: [{
        day: { type: String, enum: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
        slots: [{ type: String }]
    }],
    isVerified: { type: Boolean, default: false },
    rating: { type: Number, default: 0 },
    totalSessions: { type: Number, default: 0 },
    mentees: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    hourlyRate: { type: Number, default: 0 },
    linkedinUrl: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Mentor', mentorSchema);