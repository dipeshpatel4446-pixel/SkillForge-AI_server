require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const geminiService = require('./services/aiService');
const ideaController = require('./controllers/ideaController');

// Mock AI service
geminiService.generateIdeas = async () => ({
  ideas: [{ title: 'Mock Idea', tagline: 'Mock Tagline', description: 'Mock Description', type: 'startup' }]
});

async function testSync() {
  try {
    await mongoose.connect('mongodb://localhost:27017/skillforge');
    console.log('Connected to MongoDB');

    let user = await User.findOne({ email: 'test@example.com' });
    if (!user) {
      user = await User.create({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
        skills: []
      });
      console.log('Created test user');
    }

    console.log('Initial Skills:', user.skills);

    const req = {
      user: { id: user._id },
      body: {
        skills: ['Node.js', 'React', 'New Skill ' + Date.now()],
        experienceLevel: 'intermediate',
        budget: 'low',
        timeAvailability: 'parttime'
      }
    };

    const res = {
      status: (code) => ({ json: (data) => console.log(`Response ${code}:`, data.count, 'ideas generated') }),
      json: (data) => console.log('Response:', data.count, 'ideas generated')
    };

    await ideaController.generateIdeas(req, res);

    const updatedUser = await User.findById(user._id);
    console.log('Updated Skills:', updatedUser.skills.map(s => s.name));
    
    if (updatedUser.skills.length > user.skills.length) {
      console.log('SUCCESS: Skills synced to profile!');
    } else {
      console.log('FAILURE: Skills not synced.');
    }

    process.exit(0);
  } catch (err) {
    console.error('Test failed:', err);
    process.exit(1);
  }
}

testSync();
