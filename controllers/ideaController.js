const mongoose = require('mongoose');
const Idea = require('../models/Idea');
const User = require('../models/User');
const geminiService = require('../services/aiService');
const { v4: uuidv4 } = require('uuid');

// @desc    Generate ideas
// @route   POST /api/ideas/generate
const generateIdeas = async (req, res) => {
  try {
    const { skills, experienceLevel, budget, timeAvailability } = req.body;

    if (!skills || !Array.isArray(skills) || skills.length === 0) {
      return res.status(400).json({ success: false, message: 'Please provide at least one skill.' });
    }

    const sessionId = uuidv4();
    const context = {
      experienceLevel: experienceLevel || 'intermediate',
      budget: budget || 'low',
      timeAvailability: timeAvailability || 'parttime'
    };

    // Generate ideas using Gemini AI
    const generatedIdeasResponse = await geminiService.generateIdeas({ skills, ...context, count: 6 });
    const generatedIdeas = generatedIdeasResponse.ideas || [];

    // Save to database if user is authenticated
    const savedIdeas = [];
    if (req.user) {
      for (const idea of generatedIdeas) {
        const savedIdea = await Idea.create({
          userId: req.user.id,
          sessionId,
          type: idea.type || 'startup',
          title: idea.title,
          tagline: idea.tagline,
          description: idea.description,
          difficulty: idea.difficulty || 'Medium',
          
          // Direct Gemini mapping
          market: idea.market || {},
          financials: idea.financials || {},
          scores: idea.scores || {},
          roadmap: idea.roadmap || [],
          competitors: idea.competitors || [],
          
          tools: idea.tools || [],
          techStack: idea.techStack || [],
          mvpFeatures: idea.mvpFeatures || [],
          missingSkills: idea.missingSkills || [],
          domainIdeas: idea.domainIdeas || [],
          differentiationStrategy: idea.differentiationStrategy || '',

          // Legacy fields mapping
          marketIntelligence: idea.marketIntelligence || {},
          businessDetails: idea.businessDetails || {},
          execution: idea.execution || {},
          skillRequirements: idea.skillRequirements || {},
          launchKit: idea.launchKit || {},
          beatStrategy: idea.beatStrategy || '',
          uniqueAdvantage: idea.uniqueAdvantage || '',
          
          inputSkills: skills,
          inputContext: context,
          tags: idea.tags || []
        });
        savedIdeas.push(savedIdea);
      }

      // Update user stats, history and sync skills
      const skillObjects = skills.map(s => ({ name: String(s).trim(), level: 'intermediate' }));
      
      const user = await User.findById(req.user.id);
      if (user) {
        // Find skills that are not already in the user's skill list
        const existingSkillNames = (user.skills || []).map(s => String(s.name || s).toLowerCase().trim());
        const newSkills = skillObjects.filter(s => !existingSkillNames.includes(s.name.toLowerCase()));
        
        await User.findByIdAndUpdate(req.user.id, {
          $inc: { 'stats.ideasGenerated': generatedIdeas.length },
          $push: {
            ideaHistory: {
              $each: [{ skills, generatedAt: new Date(), count: generatedIdeas.length }],
              $slice: -20
            },
            skills: { $each: newSkills }
          }
        });
      }

      return res.status(201).json({
        success: true,
        sessionId,
        count: savedIdeas.length,
        ideas: savedIdeas
      });
    }

  } catch (error) {
    require('fs').writeFileSync('error.log', error.stack || error.message);
    console.error('Generate ideas error:', error);
    res.status(500).json({ success: false, message: 'Error generating ideas. Please try again.' });
  }
};

const { TRENDING_DATA } = require('../data/trendingData');

// @desc    Get idea by ID
// @route   GET /api/ideas/:id
const getIdea = async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Check static trending data first (for pre-defined ideas)
    const trendingIdea = TRENDING_DATA.find(t => t.id === id || t.dbId === id);
    if (trendingIdea) {
      return res.json({ success: true, idea: trendingIdea });
    }

    // 2. Check if it's a valid MongoDB ObjectId before querying
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ success: false, message: 'Idea not found (invalid ID format).' });
    }

    const idea = await Idea.findById(id);
    if (!idea) return res.status(404).json({ success: false, message: 'Idea not found.' });

    // Increment views asynchronously
    Idea.findByIdAndUpdate(id, { $inc: { views: 1 } }).catch(err => console.error('View increment error:', err));

    res.json({ success: true, idea });
  } catch (error) {
    console.error('Error fetching idea:', error);
    res.status(500).json({ success: false, message: 'Error fetching idea.' });
  }
};

// @desc    Get user's ideas
// @route   GET /api/ideas/my-ideas
const getMyIdeas = async (req, res) => {
  try {
    const { page = 1, limit = 10, type, saved } = req.query;
    const query = { userId: req.user.id };
    if (type) query.type = type;
    if (saved === 'true') query.isSaved = true;

    const ideas = await Idea.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .select('title type tagline scores financials market businessDetails isSaved createdAt inputSkills difficulty');

    const total = await Idea.countDocuments(query);

    res.json({ success: true, ideas, total, pages: Math.ceil(total / limit), currentPage: parseInt(page) });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching your ideas.' });
  }
};

// @desc    Save/unsave idea
// @route   PATCH /api/ideas/:id/save
const toggleSave = async (req, res) => {
  try {
    const idea = await Idea.findOne({ _id: req.params.id, userId: req.user.id });
    if (!idea) return res.status(404).json({ success: false, message: 'Idea not found.' });

    idea.isSaved = !idea.isSaved;
    await idea.save();

    const update = idea.isSaved
      ? { $addToSet: { savedIdeas: idea._id }, $inc: { 'stats.ideasSaved': 1 } }
      : { $pull: { savedIdeas: idea._id }, $inc: { 'stats.ideasSaved': -1 } };
    await User.findByIdAndUpdate(req.user.id, update);

    await Idea.findByIdAndUpdate(idea._id, { $inc: { saves: idea.isSaved ? 1 : -1 } });

    res.json({ success: true, isSaved: idea.isSaved, message: idea.isSaved ? 'Idea saved!' : 'Idea removed from saved.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error toggling save.' });
  }
};

// @desc    Generate landing page copy
// @route   POST /api/ideas/:id/landing-copy
const generateLandingCopy = async (req, res) => {
  try {
    const idea = await Idea.findById(req.params.id);
    if (!idea) return res.status(404).json({ success: false, message: 'Idea not found.' });

    const copy = await geminiService.generateLandingCopy(idea);

    // Update the idea's landing copy
    await Idea.findByIdAndUpdate(req.params.id, {
      'launchKit.landingPageCopy': copy
    });

    res.json({ success: true, copy });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error generating landing copy.' });
  }
};

// @desc    Get session ideas
// @route   GET /api/ideas/session/:sessionId
const getSessionIdeas = async (req, res) => {
  try {
    const ideas = await Idea.find({ sessionId: req.params.sessionId })
      .sort({ createdAt: -1 });
    res.json({ success: true, ideas });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching session ideas.' });
  }
};

// @desc    AI mentor chat
// @route   POST /api/ideas/chat
const chatMentor = async (req, res) => {
  try {
    const { message, ideaContext, conversationHistory } = req.body;
    
    if (!message) {
      return res.status(400).json({ success: false, message: 'Message is required.' });
    }

    const response = await geminiService.getMentorResponse({
      message,
      ideaContext: ideaContext || {},
      conversationHistory: conversationHistory || []
    });

    res.json({ success: true, response });
  } catch (error) {
    console.error('AI Mentor error:', error);
    res.status(500).json({ success: false, message: 'Error from AI Mentor.' });
  }
};

// @desc    Toggle Public Status
// @route   PATCH /api/ideas/:id/publish
const togglePublic = async (req, res) => {
  try {
    const idea = await Idea.findOne({ _id: req.params.id, userId: req.user.id });
    if (!idea) return res.status(404).json({ success: false, message: 'Idea not found or unauthorized.' });

    idea.isPublic = !idea.isPublic;
    await idea.save();

    res.json({ success: true, isPublic: idea.isPublic, message: idea.isPublic ? 'Idea is now public on Community Feed!' : 'Idea is now private.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error toggling public status.' });
  }
};

// @desc    Toggle Upvote Idea
// @route   POST /api/ideas/:id/upvote
const toggleUpvote = async (req, res) => {
  try {
    const idea = await Idea.findById(req.params.id);
    if (!idea) return res.status(404).json({ success: false, message: 'Idea not found.' });
    if (!idea.isPublic) return res.status(400).json({ success: false, message: 'Can only upvote public ideas.' });

    // Initialize upvotes array if it doesn't exist
    if (!idea.upvotes) idea.upvotes = [];

    const userId = req.user.id;
    const upvoteIndex = idea.upvotes.indexOf(userId);

    let isUpvoted = false;
    if (upvoteIndex === -1) {
      // Add upvote
      idea.upvotes.push(userId);
      isUpvoted = true;
    } else {
      // Remove upvote
      idea.upvotes.splice(upvoteIndex, 1);
    }
    await idea.save();

    res.json({ success: true, upvotesCount: idea.upvotes.length, isUpvoted });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error toggling upvote.' });
  }
};

// @desc    Get Community Ideas
// @route   GET /api/ideas/community
const getCommunityIdeas = async (req, res) => {
  try {
    const { page = 1, limit = 10, sort = 'recent' } = req.query;
    
    // Sort logic
    let sortObj = { createdAt: -1 };
    if (sort === 'top') {
      // Since upvotes is an array, MongoDB doesn't sort by array length easily out of the box in simple find.
      // But we can add an aggregation or just sort it if we added an upvoteCount.
      // Easiest is to add upvoteCount to the model or we can use aggregation.
      // Since we need pagination, simple aggregate:
      const ideas = await Idea.aggregate([
        { $match: { isPublic: true } },
        { $addFields: { upvotesCount: { $size: { $ifNull: ["$upvotes", []] } } } },
        { $sort: { upvotesCount: -1, createdAt: -1 } },
        { $skip: (page - 1) * parseInt(limit) },
        { $limit: parseInt(limit) }
      ]);
      
      const total = await Idea.countDocuments({ isPublic: true });
      
      // Populate user info manually if needed, but for now just return ideas
      await User.populate(ideas, { path: 'userId', select: 'name avatar' });

      return res.json({ success: true, ideas, total, pages: Math.ceil(total / limit), currentPage: parseInt(page) });
    }

    const ideas = await Idea.find({ isPublic: true })
      .populate('userId', 'name avatar')
      .sort(sortObj)
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .select('title type tagline scores financials market isPublic upvotes createdAt inputSkills difficulty userId');

    const total = await Idea.countDocuments({ isPublic: true });

    res.json({ success: true, ideas, total, pages: Math.ceil(total / limit), currentPage: parseInt(page) });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching community ideas.' });
  }
};

module.exports = { 
  generateIdeas, 
  getIdea, 
  getMyIdeas, 
  toggleSave, 
  generateLandingCopy, 
  getSessionIdeas, 
  chatMentor,
  togglePublic,
  toggleUpvote,
  getCommunityIdeas
};