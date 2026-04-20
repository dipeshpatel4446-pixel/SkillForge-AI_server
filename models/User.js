const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    minlength: [6, 'Password must be at least 6 characters'],
    select: false
  },
  avatar: {
    type: String,
    default: null
  },
  googleId: {
    type: String,
    default: null
  },
  skills: [{
    name: String,
    level: { type: String, enum: ['beginner', 'intermediate', 'advanced', 'expert'], default: 'intermediate' }
  }],
  experienceLevel: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced', 'expert'],
    default: 'intermediate'
  },
  budget: {
    type: String,
    enum: ['zero', 'low', 'medium', 'high', 'enterprise'],
    default: 'low'
  },
  timeAvailability: {
    type: String,
    enum: ['minimal', 'parttime', 'fulltime', 'dedicated'],
    default: 'parttime'
  },
  goals: [String],
  savedIdeas: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Idea'
  }],
  ideaHistory: [{
    skills: [String],
    generatedAt: { type: Date, default: Date.now },
    count: Number
  }],
  chatHistory: [{
    ideaId: String,
    messages: [{
      role: { type: String, enum: ['user', 'assistant'] },
      content: String,
      timestamp: { type: Date, default: Date.now }
    }]
  }],
  preferences: {
    notifications: { type: Boolean, default: true },
    darkMode: { type: Boolean, default: true },
    language: { type: String, default: 'en' }
  },
  stats: {
    ideasGenerated: { type: Number, default: 0 },
    ideasSaved: { type: Number, default: 0 },
    plansCreated: { type: Number, default: 0 },
    chatMessages: { type: Number, default: 0 },
    loginStreak: { type: Number, default: 0 },
    lastLogin: { type: Date, default: Date.now }
  },
  isVerified: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes
userSchema.index({ email: 1 });
userSchema.index({ googleId: 1 });

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Virtual for full profile completeness
userSchema.virtual('profileScore').get(function() {
  let score = 0;
  if (this.name) score += 20;
  if (this.email) score += 20;
  if (this.skills && this.skills.length > 0) score += 30;
  if (this.goals && this.goals.length > 0) score += 15;
  if (this.experienceLevel !== 'intermediate') score += 15;
  return Math.min(score, 100);
});

module.exports = mongoose.model('User', userSchema);