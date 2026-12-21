const jwt = require('jsonwebtoken');
const User = require('../models/User');

const signToken = (id) =>
    jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE || '7d' });

const requireJwtSecret = (res) => {
    if (process.env.JWT_SECRET) return true;
    res.status(503).json({
        success: false,
        message: 'Authentication is not configured yet. Please contact the site administrator.'
    });
    return false;
};

const validationMessage = (error) =>
    error.name === 'ValidationError'
        ? Object.values(error.errors)[0]?.message || 'Please check the information you entered.'
        : 'Please check the information you entered.';

exports.register = async (req, res) => {
    if (!requireJwtSecret(res)) return;

    try {
        const { name, email, password, role, phone, location } = req.body;
        const cleanName = typeof name === 'string' ? name.trim() : '';
        const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';

        if (!cleanName || !cleanEmail || typeof password !== 'string') {
            return res.status(400).json({
                success: false,
                message: 'Enter your name, a valid email, and a password.'
            });
        }
        if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) {
            return res.status(400).json({ success: false, message: 'Enter a valid email address.' });
        }
        if (password.length < 6) {
            return res.status(400).json({ success: false, message: 'Your password must be at least 6 characters.' });
        }

        const existing = await User.findOne({ email: cleanEmail });
        if (existing) {
            return res.status(409).json({ success: false, message: 'An account with this email already exists.' });
        }

        const user = await User.create({
            name: cleanName,
            email: cleanEmail,
            password,
            role: role === 'mentor' ? 'mentor' : 'user',
            phone,
            location
        });
        const token = signToken(user._id);

        res.status(201).json({
            success: true,
            token,
            user: { id: user._id, name: user.name, email: user.email, role: user.role }
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ success: false, message: 'An account with this email already exists.' });
        }
        if (error.name === 'ValidationError' || error.name === 'CastError') {
            return res.status(400).json({ success: false, message: validationMessage(error) });
        }
        console.error('Registration request failed:', error.name);
        res.status(500).json({ success: false, message: 'We could not create your account. Please try again.' });
    }
};

exports.login = async (req, res) => {
    if (!requireJwtSecret(res)) return;

    try {
        const { email, password } = req.body;
        const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
        if (!cleanEmail || typeof password !== 'string' || !password) {
            return res.status(400).json({ success: false, message: 'Enter your email and password.' });
        }

        const user = await User.findOne({ email: cleanEmail }).select('+password');
        if (!user || !(await user.matchPassword(password))) {
            return res.status(401).json({ success: false, message: 'That email and password do not match.' });
        }

        const token = signToken(user._id);
        user.lastLogin = new Date();
        await user.save();
        res.json({
            success: true,
            token,
            user: { id: user._id, name: user.name, email: user.email, role: user.role }
        });
    } catch (error) {
        console.error('Login request failed:', error.name);
        res.status(500).json({ success: false, message: 'We could not sign you in. Please try again.' });
    }
};

exports.me = async (req, res) => {
    const user = await User.findById(req.user._id).populate('skills').populate('bookmarks');
    res.json({ success: true, user });
};
