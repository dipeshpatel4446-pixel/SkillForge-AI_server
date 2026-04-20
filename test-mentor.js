require('dotenv').config();
const aiService = require('./services/aiService');

async function test() {
  try {
    console.log('Testing AI Mentor...');
    const result = await aiService.getMentorResponse({
      message: "How do I start?",
      ideaContext: { title: "Web scraper", description: "Scrape things" },
      conversationHistory: [
        { role: 'assistant', content: 'Hello, how can I help you build this?' },
        { role: 'user', content: 'I need some help' }
      ]
    });
    console.log("SUCCESS:", result);
  } catch (err) {
    console.error("FAIL:", err);
  }
}

test();
