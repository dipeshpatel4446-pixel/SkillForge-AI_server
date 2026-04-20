const express = require('express');
const router = express.Router();
const { protect, optionalAuth } = require('../middleware/auth');

const {
  generateSkillPlan,
  getSkillPlans,
  getSkillPlan,
  updateProgress,
  deleteSkillPlan
} = require('../controllers/skillPlanController');

// Generate plan
router.post('/generate', protect, generateSkillPlan);

// Get all user plans
router.get('/user', protect, getSkillPlans);

// Get single plan
router.get('/:id', protect, getSkillPlan);

// Update progress
router.patch('/:id/progress', protect, updateProgress);

// Delete plan
router.delete('/:id', protect, deleteSkillPlan);

module.exports = router;