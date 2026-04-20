const User = require('../models/User');
const { generateToken } = require('../middleware/auth');
const { validationResult } = require('express-validator');

// @desc    Register user
// @route   POST /api/auth/register
const register = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { name, email, password, skills, experienceLevel, budget, timeAvailability } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email already registered.' });
    }

    const user = await User.create({
      name, email, password,
      skills: skills || [],
      experienceLevel: experienceLevel || 'intermediate',
      budget: budget || 'low',
      timeAvailability: timeAvailability || 'parttime'
    });

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: 'Account created successfully!',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        skills: user.skills,
        experienceLevel: user.experienceLevel,
        stats: user.stats,
        profileScore: user.profileScore
      }
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ success: false, message: 'Server error during registration.' });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
const login = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    if (!user.password) {
      return res.status(401).json({ success: false, message: 'This account uses Google login.' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    // Update last login
    user.stats.lastLogin = new Date();
    user.stats.loginStreak = (user.stats.loginStreak || 0) + 1;
    await user.save({ validateBeforeSave: false });

    const token = generateToken(user._id);

    res.json({
      success: true,
      message: 'Login successful!',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        skills: user.skills,
        experienceLevel: user.experienceLevel,
        savedIdeas: user.savedIdeas,
        stats: user.stats,
        profileScore: user.profileScore
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Server error during login.' });
  }
};

// @desc    Get current user
// @route   GET /api/auth/me
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('savedIdeas', 'title type tagline scores businessDetails')
      .select('-password');

    res.json({ success: true, user: { ...user.toJSON(), profileScore: user.profileScore } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching user data.' });
  }
};

// @desc    Update profile
// @route   PUT /api/auth/profile
const updateProfile = async (req, res) => {
  try {
    const { name, skills, experienceLevel, budget, timeAvailability, goals, preferences } = req.body;

    const updateData = {};
    if (name) updateData.name = name;
    if (skills) updateData.skills = skills;
    if (experienceLevel) updateData.experienceLevel = experienceLevel;
    if (budget) updateData.budget = budget;
    if (timeAvailability) updateData.timeAvailability = timeAvailability;
    if (goals) updateData.goals = goals;
    if (preferences) updateData.preferences = preferences;

    const user = await User.findByIdAndUpdate(req.user.id, updateData, {
      new: true,
      runValidators: true
    }).select('-password');

    res.json({ success: true, message: 'Profile updated!', user });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error updating profile.' });
  }
};

// @desc    Change password
// @route   PUT /api/auth/change-password
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user.id).select('+password');

    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Current password is incorrect.' });
    }

    user.password = newPassword;
    await user.save();

    res.json({ success: true, message: 'Password changed successfully!' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error changing password.' });
  }
};

// @desc    Get dashboard stats and data
// @route   GET /api/auth/dashboard
const getDashboard = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('savedIdeas', 'title type tagline scores businessDetails financials difficulty');

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    // Calculate unique skills from history
    const historySkills = new Set();
    (user.ideaHistory || []).forEach(act => {
      (act.skills || []).forEach(s => historySkills.add(String(s).toLowerCase().trim()));
    });
    // Add permanent skills
    (user.skills || []).forEach(s => historySkills.add(String(s.name || s).toLowerCase().trim()));

    const stats = {
      savedIdeasCount: user.stats.ideasSaved || 0,
      totalIdeasGenerated: user.stats.ideasGenerated || 0,
      readinessScore: user.profileScore || 0,
      totalUniqueSkills: historySkills.size,
      savedIdeas: user.savedIdeas || [],
      recentActivity: (user.ideaHistory || []).map(act => ({
        ideasCount: act.count,
        skills: act.skills,
        generatedAt: act.generatedAt
      })).slice(0, 10)
    };

    res.json({ success: true, stats });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ success: false, message: 'Error fetching dashboard data.' });
  }
};

module.exports = { register, login, getMe, updateProfile, changePassword, getDashboard };