// ─── Initialize AI Clients ────────────────────────────────────────────────────
const { GoogleGenerativeAI } = require('@google/generative-ai');

let geminiClient = null;

async function getGeminiClient() {
  if (!geminiClient && process.env.GEMINI_API_KEY) {
    geminiClient = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  }
  if (!geminiClient) {
    throw new Error('GEMINI_API_KEY is not configured');
  }
  return geminiClient;
}

// ─── Retry & Timeout Wrapper ──────────────────────────────────────────────────
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const withTimeout = (promiseFn, ms) => {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error('AI_TIMEOUT'));
    }, ms);
    
    promiseFn()
      .then((value) => {
        clearTimeout(timer);
        resolve(value);
      })
      .catch((reason) => {
        clearTimeout(timer);
        reject(reason);
      });
  });
};

/**
 * Executes a function with exponential backoff, timeout, and fallback model support.
 */
async function withRetryAndFallback(actionFn) {
  const models = ['gemini-flash-latest', 'gemini-pro-latest'];
  const MAX_RETRIES = 5;
  const TIMEOUT_MS = 60000;
  
  let lastError;

  for (let mIdx = 0; mIdx < models.length; mIdx++) {
    const aiModelName = models[mIdx];
    
    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
      try {
        console.log(`[AI] Using ${aiModelName} (Attempt ${attempt}/${MAX_RETRIES})...`);
        
        // Wrap the action execution in a timeout (10 seconds)
        return await withTimeout(() => actionFn(aiModelName), TIMEOUT_MS);
        
      } catch (err) {
        lastError = err;
        const isTimeout = err.message === 'AI_TIMEOUT';
        
        console.warn(`[AI] Attempt ${attempt} failed on ${aiModelName}: ${isTimeout ? 'Request timed out' : err.message}`);
        
        // If it's the last attempt for this model
        if (attempt === MAX_RETRIES) {
          console.warn(`[AI] Exhausted retries for ${aiModelName}.`);
          break; // Break inner loop to fallback to the next model
        }

        // Exponential backoff: Base 1s, multiplied by powers of 2 for each retry, capped at 5s.
        const baseDelay = 1000;
        const backoff = Math.min(baseDelay * Math.pow(2, attempt - 1), 5000); 
        console.log(`[AI] Waiting ${backoff}ms before retry...`);
        await delay(backoff);
      }
    }
  }
  
  // If we reach here, all models and retries failed
  console.error('[AI] All models and retries exhausted. Returning clean error to prevent crash.');
  const finalError = new Error('AI Service is currently unavailable due to high demand. Please try again later.');
  finalError.status = 503;
  throw finalError; // Triggers controller's try/catch, giving a clean 503 response without crashing the server
}

// ─── Core AI Call ─────────────────────────────────────────────────────────────
async function callAI(prompt, systemPrompt = '', maxTokens = 4000) {
  const genAI = await getGeminiClient();

  // Execute the AI request with our resilient wrapper
  const text = await withRetryAndFallback(async (modelName) => {
    const model = genAI.getGenerativeModel({
      model: modelName,
      systemInstruction: systemPrompt || 'You are a helpful assistant. Return only valid JSON.',
      generationConfig: { 
        maxOutputTokens: maxTokens, 
        temperature: 0.7,
        responseMimeType: 'application/json'
      },
    });

    const result = await model.generateContent(prompt);
    return result.response.text();
  });

  console.log(`[AI] Success! Response length: ${text.length} chars`);

  let jsonStr = text.trim();
  
  // Remove markdown code block syntax globally
  jsonStr = jsonStr.replace(/```(?:json)?/gi, '').replace(/```/g, '').trim();
  
  // Find the first JSON structure opener ({ or [) and the last closer (} or ])
  const firstBrace = jsonStr.indexOf('{');
  const firstBracket = jsonStr.indexOf('[');
  let firstIdx = -1;
  if (firstBrace !== -1 && firstBracket !== -1) firstIdx = Math.min(firstBrace, firstBracket);
  else if (firstBrace !== -1) firstIdx = firstBrace;
  else if (firstBracket !== -1) firstIdx = firstBracket;
  
  const lastBrace = jsonStr.lastIndexOf('}');
  const lastBracket = jsonStr.lastIndexOf(']');
  let lastIdx = Math.max(lastBrace, lastBracket);
  
  if (firstIdx !== -1 && lastIdx !== -1 && lastIdx >= firstIdx) {
    jsonStr = jsonStr.substring(firstIdx, lastIdx + 1);
  }

  try {
    return JSON.parse(jsonStr);
  } catch (parseErr) {
    console.error('[AI] JSON parse failed. Extractions attempted.');
    console.error('[AI] First 50 chars:', jsonStr.substring(0, 50));
    console.error('[AI] Last 50 chars:', jsonStr.substring(jsonStr.length - 50));
    throw new Error(`AI returned unparseable JSON: ${parseErr.message}`);
  }
}

// ─── Generate Business Ideas ──────────────────────────────────────────────────
async function generateIdeas({ skills, experienceLevel, budget, timeAvailability, count = 3 }) {
  const systemPrompt = 'You are an elite startup advisor. Return ONLY a valid JSON object. No markdown, no text outside the JSON.';

  const prompt = `Generate exactly ${count} specific, realistic, monetizable business ideas for someone with these skills: ${skills.join(', ')}.

Person profile: ${experienceLevel} experience, ${budget} budget, ${timeAvailability} time.

CRITICAL RULES:
- Be hyper-specific, not generic
- EVERY idea MUST have "market", "financials", "roadmap", "competitors" filled in completely
- roadmap MUST have exactly 3 phases: week1, month1, growth
- financials.revenueModels MUST be a non-empty array
- tools and techStack MUST be non-empty arrays

Return this exact JSON structure, filled with real specific data:
{
  "ideas": [
    {
      "id": "unique-kebab-slug",
      "type": "startup",
      "title": "Specific Idea Name",
      "tagline": "One punchy value proposition",
      "description": "4-5 sentences explaining what it is, who buys it, why now, and what makes it unique.",
      "difficulty": "Medium",
      "tools": ["Real Tool 1", "Real Tool 2", "Real Tool 3"],
      "techStack": ["Tech 1", "Tech 2", "Tech 3"],
      "mvpFeatures": ["Core feature 1", "Core feature 2", "Core feature 3"],
      "missingSkills": ["Skill to learn 1", "Skill to learn 2"],
      "domainIdeas": ["domain1.com", "domain2.io"],
      "differentiationStrategy": "2-3 sentences on how to beat the competition.",
      "market": {
        "size": "$X.XB by 202X",
        "demandScore": 88,
        "competitionLevel": "Low",
        "growthTrend": "Rising",
        "targetAudience": "Specific description of who buys this",
        "insight": "2-3 sentences on WHY this market is a huge opportunity right now."
      },
      "financials": {
        "earningPotential": "$3,000-$15,000/mo",
        "timeToFirstRevenue": "2-4 weeks",
        "startupCost": "$0-$500",
        "revenueModels": ["Revenue Model 1", "Revenue Model 2", "Revenue Model 3"]
      },
      "scores": {
        "demand": 88,
        "profitability": 82,
        "scalability": 79,
        "successPrediction": 74,
        "validationScore": 81
      },
      "roadmap": [
        {
          "phase": "week1",
          "duration": "Day 1-7",
          "title": "Foundation Phase",
          "tasks": ["Specific task 1", "Specific task 2", "Specific task 3", "Specific task 4"]
        },
        {
          "phase": "month1",
          "duration": "Day 8-30",
          "title": "First Revenue",
          "tasks": ["Specific task 1", "Specific task 2", "Specific task 3", "Specific task 4"]
        },
        {
          "phase": "growth",
          "duration": "Month 2+",
          "title": "Scale & Automate",
          "tasks": ["Specific task 1", "Specific task 2", "Specific task 3", "Specific task 4"]
        }
      ],
      "competitors": [
        {
          "name": "Real Competitor Name",
          "pricing": "$49/mo",
          "weakness": "Specific weakness you can exploit",
          "marketShare": "High"
        }
      ]
    }
  ]
}`;

  return await callAI(prompt, systemPrompt, 12000);
}

// ─── Generate Skill Development Plan ─────────────────────────────────────────
async function generateSkillPlan({ currentSkills, targetGoal, currentLevel, timeframe, hoursPerDay, learningStyle }) {
  const systemPrompt = 'You are a world-class learning strategist. Return ONLY a valid JSON object. No markdown, no text outside the JSON.';

  const prompt = `Create a personalized skill development plan.

Current skills: ${(currentSkills || []).join(', ')}
Target goal: ${targetGoal}
Level: ${currentLevel || 'intermediate'}
Timeframe: ${timeframe || '3 months'}
Hours/day: ${hoursPerDay || 2}
Style: ${learningStyle || 'visual'}

Return this exact JSON, filled with specific data:
{
  "title": "Specific Roadmap Title",
  "summary": "2-3 sentences summarizing the plan and its outcome.",
  "totalDuration": "12 weeks",
  "estimatedSalaryIncrease": "20-35%",
  "keyOutcomes": ["Outcome 1", "Outcome 2", "Outcome 3"],
  "careerPaths": ["Career Path 1", "Career Path 2"],
  "strengthAreas": ["Existing strength 1", "Existing strength 2"],
  "gapAnalysis": {
    "existingStrengths": ["Strength 1", "Strength 2"],
    "criticalGaps": [
      { 
        "skill": "Gap Skill", 
        "priority": "critical", 
        "currentLevel": "Beginner", 
        "targetLevel": "Advanced", 
        "estimatedTimeToLearn": "3 weeks",
        "gapSize": "large" 
      }
    ],
    "readinessScore": 55,
    "completionEstimate": "12 weeks"
  },
  "weeklyPlan": [
    {
      "week": 1,
      "title": "Week 1: Foundation",
      "focus": "Core concept focus area",
      "dailyTasks": ["Day 1: Task A", "Day 2: Task B", "Day 3: Task C", "Day 4: Task D", "Day 5: Task E"],
      "milestone": "Specific achievable milestone",
      "resources": [
        { "title": "Resource Name", "platform": "YouTube", "url": "https://www.youtube.com/results?search_query=learn+${encodeURIComponent(targetGoal)}", "duration": "2h", "isFree": true }
      ]
    }
  ],
  "phases": [
    {
      "phaseNumber": 1,
      "title": "Phase 1: Foundation",
      "duration": "4 weeks",
      "objective": "Build core knowledge",
      "skills": ["Skill 1", "Skill 2"],
      "dailyTasks": [{ "day": 1, "task": "Specific task", "duration": "1 hr", "type": "study" }],
      "weeklyMilestones": [{ "week": 1, "milestone": "Goal", "deliverable": "What you build" }],
      "practiceProjects": [{ "title": "Project Name", "description": "What you build", "difficulty": "Beginner", "estimatedTime": "5 hrs", "skills": ["Skill 1"] }]
    }
  ],
  "courses": [
    {
      "title": "Complete ${targetGoal} Course",
      "platform": "Udemy",
      "url": "https://www.udemy.com/courses/search/?q=${encodeURIComponent(targetGoal)}",
      "duration": "20 hrs",
      "level": "Beginner",
      "priority": "High"
    },
    {
      "title": "${targetGoal} - Full Course for Beginners",
      "platform": "YouTube",
      "url": "https://www.youtube.com/results?search_query=${encodeURIComponent(targetGoal)}+full+course",
      "duration": "8 hrs",
      "level": "Beginner",
      "priority": "High"
    },
    {
      "title": "${targetGoal} Professional Certificate",
      "platform": "Coursera",
      "url": "https://www.coursera.org/search?query=${encodeURIComponent(targetGoal)}",
      "duration": "40 hrs",
      "level": "Intermediate",
      "priority": "Medium"
    }
  ],
  "dailyPlan": {
    "morningRoutine": "Specific morning study activity",
    "mainLearning": "Core topic to study",
    "practiceSession": "What to practice",
    "eveningReview": "Review activity",
    "weekendProject": "Weekend project",
    "totalHoursPerDay": 2
  }
}`;

  return await callAI(prompt, systemPrompt, 8192);
}

// ─── Generate Landing Copy ────────────────────────────────────────────────────
async function generateLandingCopy(idea) {
  const systemPrompt = 'You are a conversion copywriter. Return ONLY valid JSON.';
  const prompt = `Landing page copy for: ${idea.title} — ${idea.tagline}
Return JSON: { "headline": "", "subheadline": "", "benefits": [], "callToAction": "", "faq": [{"q":"","a":""}] }`;
  return await callAI(prompt, systemPrompt, 1500);
}

// ─── AI Mentor Chat ───────────────────────────────────────────────────────────
async function getMentorResponse({ message, ideaContext, conversationHistory }) {
  const ideaName = ideaContext?.title || 'this idea';
  const ideaDesc = ideaContext?.description || '';
  
  const systemPrompt = `You are SkillForge AI Mentor — a direct, action-focused startup advisor.
You are helping someone build: "${ideaName}".
Idea context: ${ideaDesc}
Be specific, actionable, and concise. Use numbered lists. Max 300 words.`;

  const genAI = await getGeminiClient();

  const responseText = await withRetryAndFallback(async (modelName) => {
    const model = genAI.getGenerativeModel({
      model: modelName,
      systemInstruction: systemPrompt,
    });

    // Gemini requires alternating user/model roles; filter to ensure clean history
    const rawHistory = (conversationHistory || []);
    let history = [];
    for (let i = 0; i < rawHistory.length; i++) {
      const m = rawHistory[i];
      const role = m.role === 'assistant' ? 'model' : 'user';
      // Skip consecutive same-role messages (Gemini doesn't allow them)
      if (history.length > 0 && history[history.length - 1].role === role) continue;
      history.push({ role, parts: [{ text: String(m.content || '') }] });
    }

    // Guarantee rules: first message MUST be user, last message MUST be model
    if (history.length > 0 && history[0].role === 'model') {
      history.shift(); // Remove the leading model message
    }
    if (history.length > 0 && history[history.length - 1].role === 'user') {
      history.pop(); // Remove the trailing user message to prevent double-user error
    }

    const chat = model.startChat({ history });
    const result = await chat.sendMessage(String(message || 'Hello'));
    return result.response.text();
  });

  return responseText;
}

module.exports = {
  generateIdeas,
  generateSkillPlan,
  generateLandingCopy,
  getMentorResponse,
  callAI,
};