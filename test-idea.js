require('dotenv').config();
const aiService = require('./services/aiService');

async function test() {
  try {
    const ideas = await aiService.generateIdeas({
      skills: ['JavaScript'],
      experienceLevel: 'intermediate',
      budget: 'low',
      timeAvailability: 'parttime'
    });
    console.log("SUCCESS!", JSON.stringify(ideas).slice(0, 50));
  } catch (error) {
    console.error("FAIL:", error);
  }
}

test();

