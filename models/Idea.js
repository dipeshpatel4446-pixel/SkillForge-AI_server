const mongoose = require('mongoose');

const ideaSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  sessionId: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['startup', 'freelance', 'side-hustle', 'business', 'productized-service'],
    required: true
  },
  title: { type: String, required: true, trim: true },
  tagline: { type: String, required: true },
  description: { type: String, required: true },
  
  difficulty: String,
  
  // Direct support for Gemini payload structure
  market: mongoose.Schema.Types.Mixed,
  financials: mongoose.Schema.Types.Mixed,
  scores: mongoose.Schema.Types.Mixed,
  roadmap: [mongoose.Schema.Types.Mixed],
  competitors: [mongoose.Schema.Types.Mixed],
  
  tools: [String],
  techStack: [String],
  mvpFeatures: [String],
  missingSkills: [String],
  domainIdeas: [String],
  differentiationStrategy: String,

  // Legacy / Other Business Details
  marketIntelligence: mongoose.Schema.Types.Mixed,
  businessDetails: mongoose.Schema.Types.Mixed,
  execution: mongoose.Schema.Types.Mixed,
  skillRequirements: mongoose.Schema.Types.Mixed,
  launchKit: mongoose.Schema.Types.Mixed,
  beatStrategy: String,
  uniqueAdvantage: String,
  
  // Metadata
  inputSkills: [String],
  inputContext: {
    experienceLevel: String,
    budget: String,
    timeAvailability: String
  },
  isSaved: { type: Boolean, default: false },
  isTrending: { type: Boolean, default: false },
  isPublic: { type: Boolean, default: false },
  upvotes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  views: { type: Number, default: 0 },
  saves: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  tags: [String]
}, {
  timestamps: true,
  toJSON: { virtuals: true }
});

// Indexes
ideaSchema.index({ userId: 1, createdAt: -1 });
ideaSchema.index({ isSaved: 1 });
ideaSchema.index({ isTrending: 1 });
ideaSchema.index({ isPublic: 1, createdAt: -1 });
ideaSchema.index({ type: 1 });
ideaSchema.index({ inputSkills: 1 });

module.exports = mongoose.model('Idea', ideaSchema);