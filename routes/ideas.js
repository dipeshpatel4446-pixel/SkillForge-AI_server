const express = require('express');
const router = express.Router();
const { protect, optionalAuth } = require('../middleware/auth');

const {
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
} = require('../controllers/ideaController');

// Public routes
router.get('/community', getCommunityIdeas);
router.post('/generate', protect, generateIdeas);
router.post('/chat', optionalAuth, chatMentor);
router.get('/:id', optionalAuth, getIdea);
router.get('/session/:sessionId', getSessionIdeas);

// Protected routes
router.get('/my-ideas', protect, getMyIdeas);
router.patch('/:id/save', protect, toggleSave);
router.patch('/:id/publish', protect, togglePublic);
router.post('/:id/upvote', protect, toggleUpvote);
router.post('/:id/landing-copy', protect, generateLandingCopy);

module.exports = router;