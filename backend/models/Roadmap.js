const mongoose = require('mongoose');

const stepSchema = new mongoose.Schema({
    order: { type: Number, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: {
        type: String,
        enum: ['Idea Validation', 'Skills & Tools', 'Legal & Registration', 'Cost Estimation', 'Marketing', 'Operations'],
        default: 'Idea Validation'
    },
    estimatedTime: { type: String },
    resources: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Resource' }],
    checklist: [{ type: String }]
});

const roadmapSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    businessIdea: { type: mongoose.Schema.Types.ObjectId, ref: 'BusinessIdea' },
    steps: [stepSchema],
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Roadmap', roadmapSchema);