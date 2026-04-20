const SkillPlan = require('../models/SkillPlan');
const User = require('../models/User');
const geminiService = require('../services/aiService');

// @desc    Generate skill development plan
// @route   POST /api/skill-plan/generate
const generateSkillPlan = async (req, res) => {
  try {
    const { currentSkills, targetGoal, timeframe, learningStyle, hoursPerDay, currentLevel } = req.body;

    if (!currentSkills || currentSkills.length === 0) {
      return res.status(400).json({ success: false, message: 'Current skills are required.' });
    }
    if (!targetGoal) {
      return res.status(400).json({ success: false, message: 'Target goal is required.' });
    }

    const context = {
      timeframe: timeframe || '3 months',
      learningStyle: learningStyle || 'visual',
      hoursPerDay: hoursPerDay || 2,
      currentLevel: currentLevel || 'intermediate'
    };

    const planData = await geminiService.generateSkillPlan({ currentSkills, targetGoal, ...context });
    console.log('DEBUG: AI Plan Data Keys:', Object.keys(planData));

    // Plan object to return
    const plan = {
      title: planData.title || `Roadmap to ${targetGoal}`,
      summary: planData.summary,
      totalDuration: planData.totalDuration,
      estimatedSalaryIncrease: planData.estimatedSalaryIncrease,
      keyOutcomes: planData.keyOutcomes || [],
      careerPaths: planData.careerPaths || [],
      strengthAreas: planData.strengthAreas || [],
      input: { currentSkills, targetGoal, ...context },
      gapAnalysis: planData.gapAnalysis || {},
      weeklyPlan: planData.weeklyPlan || [],
      phases: planData.phases || [],
      courses: planData.courses || [],
      dailyPlan: planData.dailyPlan || {}
    };

    // Save to database only if user is authenticated
    if (req.user) {
      const savedPlan = await SkillPlan.create({
        ...plan,
        userId: req.user.id
      });

      await User.findByIdAndUpdate(req.user.id, {
        $inc: { 'stats.plansCreated': 1 }
      });

      return res.status(201).json({ success: true, plan: savedPlan });
    }
  } catch (error) {
    console.error('Generate skill plan error:', error);
    const msg = error.message?.includes('JSON')
      ? 'AI returned an invalid response. Please try again.'
      : error.message?.includes('API key')
        ? 'AI service not configured. Check GEMINI_API_KEY in .env.'
        : `Error generating skill plan: ${error.message || 'Unknown error'}`;
    res.status(500).json({ success: false, message: msg });
  }
};

// @desc    Get user's skill plans
// @route   GET /api/skill-plan
const getSkillPlans = async (req, res) => {
  try {
    const plans = await SkillPlan.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .select('title input gapAnalysis progress isActive createdAt');

    res.json({ success: true, plans });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching skill plans.' });
  }
};

// @desc    Get single skill plan
// @route   GET /api/skill-plan/:id
const getSkillPlan = async (req, res) => {
  try {
    const plan = await SkillPlan.findOne({ _id: req.params.id, userId: req.user.id });
    if (!plan) return res.status(404).json({ success: false, message: 'Skill plan not found.' });
    res.json({ success: true, plan });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching skill plan.' });
  }
};

// @desc    Update progress
// @route   PATCH /api/skill-plan/:id/progress
const updateProgress = async (req, res) => {
  try {
    const { completedTask, completedMilestone, completedSkill, timeSpent } = req.body;
    const plan = await SkillPlan.findOne({ _id: req.params.id, userId: req.user.id });
    if (!plan) return res.status(404).json({ success: false, message: 'Skill plan not found.' });

    if (completedTask !== undefined) {
      const taskIndex = plan.progress.completedTasks.indexOf(completedTask);
      if (taskIndex > -1) {
        plan.progress.completedTasks.splice(taskIndex, 1);
      } else {
        plan.progress.completedTasks.push(completedTask);
      }
    }
    if (completedMilestone) {
      const msIndex = plan.progress.completedMilestones.indexOf(completedMilestone);
      if (msIndex > -1) plan.progress.completedMilestones.splice(msIndex, 1);
      else plan.progress.completedMilestones.push(completedMilestone);
    }
    if (completedSkill) {
      const skIndex = plan.progress.completedSkills.indexOf(completedSkill);
      if (skIndex > -1) plan.progress.completedSkills.splice(skIndex, 1);
      else plan.progress.completedSkills.push(completedSkill);
    }
    if (timeSpent) plan.progress.timeSpent = (plan.progress.timeSpent || 0) + timeSpent;

    // Calculate overall progress
    const totalTasks = plan.phases.reduce((acc, p) => acc + (p.dailyTasks?.length || 0), 0);
    const totalMilestones = plan.phases.reduce((acc, p) => acc + (p.weeklyMilestones?.length || 0), 0);
    const completedItems = plan.progress.completedTasks.length + plan.progress.completedMilestones.length;
    const totalItems = totalTasks + totalMilestones;
    plan.progress.overallProgress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
    plan.progress.lastActivity = new Date();
    plan.progress.streakDays = (plan.progress.streakDays || 0) + 1;

    await plan.save();
    res.json({ success: true, progress: plan.progress, message: 'Progress updated!' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error updating progress.' });
  }
};

// @desc    Delete skill plan
// @route   DELETE /api/skill-plan/:id
const deleteSkillPlan = async (req, res) => {
  try {
    await SkillPlan.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    res.json({ success: true, message: 'Skill plan deleted.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error deleting skill plan.' });
  }
};

module.exports = { generateSkillPlan, getSkillPlans, getSkillPlan, updateProgress, deleteSkillPlan };