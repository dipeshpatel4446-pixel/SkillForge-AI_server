const mongoose = require('mongoose');

const skillPlanSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: { type: String, required: true },
  
  // Summary fields
  summary: { type: String },
  totalDuration: { type: String },
  estimatedSalaryIncrease: { type: String },
  keyOutcomes: [String],
  careerPaths: [String],
  strengthAreas: [String],

  // Input
  input: {
    currentSkills: [String],
    targetGoal: String,
    timeframe: String,
    learningStyle: String,
    hoursPerDay: Number,
    currentLevel: String
  },

  // Gap Analysis
  gapAnalysis: {
    existingStrengths: [String],
    criticalGaps: [{
      skill: String,
      priority: String,
      currentLevel: String,
      targetLevel: String,
      estimatedTimeToLearn: String,
      gapSize: String,
      resources: Number
    }],
    readinessScore: Number,
    completionEstimate: String
  },

  // Weekly Plan (Frontend preferred structure)
  weeklyPlan: [{
    week: Number,
    title: String,
    focus: String,
    dailyTasks: [String],
    milestone: String,
    resources: [{
      title: String,
      platform: String,
      url: String,
      duration: String,
      isFree: Boolean
    }]
  }],

  // Learning Roadmap - Phases (Internal structure)
  phases: [{
    phaseNumber: Number,
    title: String,
    duration: String,
    objective: String,
    skills: [String],
    dailyTasks: [{
      day: Number,
      task: String,
      duration: String,
      type: { type: String, enum: ['study', 'practice', 'project', 'review'] }
    }],
    weeklyMilestones: [{
      week: Number,
      milestone: String,
      deliverable: String,
      successCriteria: String
    }],
    practiceProjects: [{
      title: String,
      description: String,
      difficulty: String,
      estimatedTime: String,
      skills: [String]
    }]
  }],

  // Course Recommendations
  courses: [{
    title: String,
    platform: String,
    url: String,
    duration: String,
    level: String,
    rating: Number,
    price: String,
    skills: [String],
    certificate: Boolean,
    priority: { type: String }
  }],

  // Daily Plan
  dailyPlan: {
    morningRoutine: String,
    mainLearning: String,
    practiceSession: String,
    eveningReview: String,
    weekendProject: String,
    totalHoursPerDay: Number
  },

  // Progress Tracking
  progress: {
    currentPhase: { type: Number, default: 1 },
    completedSkills: [String],
    completedTasks: [String], // Changed to String to store week-task keys
    completedMilestones: [String],
    overallProgress: { type: Number, default: 0, min: 0, max: 100 },
    streakDays: { type: Number, default: 0 },
    lastActivity: { type: Date, default: Date.now },
    timeSpent: { type: Number, default: 0 }
  },

  // Metadata
  isActive: { type: Boolean, default: true },
  completedAt: Date
}, {
  timestamps: true,
  toJSON: { virtuals: true }
});

skillPlanSchema.index({ userId: 1, createdAt: -1 });
skillPlanSchema.index({ isActive: 1 });

module.exports = mongoose.model('SkillPlan', skillPlanSchema);