require('dotenv').config();
const aiService = require('./services/aiService');

async function test() {
  try {
    console.log('Testing generateSkillPlan...');
    const result = await aiService.generateSkillPlan({
      currentSkills: ['HTML', 'CSS'],
      targetGoal: 'React Developer',
      currentLevel: 'beginner',
      timeframe: '3 months',
      hoursPerDay: 2,
      learningStyle: 'visual'
    });
    console.log("GAP ANALYSIS:", JSON.stringify(result.gapAnalysis, null, 2));
    console.log("Full Object Keys:", Object.keys(result));
  } catch (err) {
    console.error("FAIL:", err);
  }
}

test();
