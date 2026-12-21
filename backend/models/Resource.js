const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
    title: { type: String, required: true },
    type: { type: String, enum: ['video', 'article', 'checklist', 'pdf'], required: true },
    url: { type: String, required: true },
    description: { type: String },
    category: { type: String },
    duration: { type: String },
    language: { type: String, default: 'English' },
    isApproved: { type: Boolean, default: false },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Resource', resourceSchema);