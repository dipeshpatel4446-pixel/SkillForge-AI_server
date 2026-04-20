// ─── Market Intelligence Service ─────────────────────────────────────────────
// Combines AI output with structured market data
// In production: integrate Google Trends API, Statista, etc.

const MARKET_TRENDS = {
  'web development': { growth: 22, demand: 'Very High', avgRate: '$85-150/hr' },
  'react': { growth: 31, demand: 'Very High', avgRate: '$90-160/hr' },
  'python': { growth: 28, demand: 'Very High', avgRate: '$80-140/hr' },
  'machine learning': { growth: 45, demand: 'Critical', avgRate: '$100-200/hr' },
  'ai': { growth: 67, demand: 'Critical', avgRate: '$120-250/hr' },
  'data science': { growth: 36, demand: 'Very High', avgRate: '$95-175/hr' },
  'ui/ux design': { growth: 19, demand: 'High', avgRate: '$70-130/hr' },
  'digital marketing': { growth: 14, demand: 'High', avgRate: '$50-100/hr' },
  'seo': { growth: 12, demand: 'Medium', avgRate: '$40-80/hr' },
  'content writing': { growth: 8, demand: 'Medium', avgRate: '$30-70/hr' },
  'video editing': { growth: 24, demand: 'High', avgRate: '$45-90/hr' },
  'node.js': { growth: 26, demand: 'High', avgRate: '$80-150/hr' },
  'typescript': { growth: 38, demand: 'Very High', avgRate: '$85-155/hr' },
  'mobile development': { growth: 20, demand: 'High', avgRate: '$85-160/hr' },
  'blockchain': { growth: 18, demand: 'Medium', avgRate: '$90-180/hr' },
  'devops': { growth: 33, demand: 'Very High', avgRate: '$95-170/hr' },
  'cloud': { growth: 29, demand: 'Very High', avgRate: '$90-165/hr' },
  'cybersecurity': { growth: 41, demand: 'Critical', avgRate: '$100-190/hr' },
  'copywriting': { growth: 11, demand: 'Medium', avgRate: '$40-85/hr' },
  'graphic design': { growth: 9, demand: 'Medium', avgRate: '$35-75/hr' },
};

const TRENDING_IDEAS = [
  {
    id: 'trend-1',
    title: 'AI Agent Automation for SMBs',
    type: 'startup',
    description: 'Build custom AI agents that automate repetitive business workflows for small and medium businesses. Target niches like legal, accounting, or e-commerce.',
    trendingRank: 1,
    scores: { demand: 94, profitability: 88, scalability: 91, successPrediction: 82 },
    financials: {
      earningPotential: '$8,000-$40,000/mo',
      timeToFirstRevenue: '2-4 weeks',
      startupCost: '$500-$2,000',
    },
    market: {
      size: '$15.7B by 2027',
      demandScore: 94,
      competitionLevel: 'Low',
      growthTrend: '↑ Rising +67%',
    },
    difficulty: 'Medium',
    tools: ['LangChain', 'OpenAI API', 'n8n', 'Make.com', 'Zapier'],
  },
  {
    id: 'trend-2',
    title: 'Micro-SaaS Vertical Tools',
    type: 'startup',
    description: 'Build laser-focused SaaS tools for a specific industry vertical. Target niches like salon booking, gym management, or restaurant inventory.',
    trendingRank: 2,
    scores: { demand: 88, profitability: 91, scalability: 87, successPrediction: 79 },
    financials: {
      earningPotential: '$3,000-$20,000/mo MRR',
      timeToFirstRevenue: '4-8 weeks',
      startupCost: '$1,000-$5,000',
    },
    market: {
      size: '$8.2B by 2026',
      demandScore: 88,
      competitionLevel: 'Low',
      growthTrend: '↗ Emerging +45%',
    },
    difficulty: 'Medium',
    tools: ['Next.js', 'Stripe', 'Supabase', 'Vercel'],
  },
  {
    id: 'trend-3',
    title: 'AI-Powered Brand Identity Studio',
    type: 'freelance',
    description: 'Offer premium brand identity packages using AI tools to deliver 10x faster than traditional agencies, at 50% of the price.',
    trendingRank: 3,
    scores: { demand: 86, profitability: 84, scalability: 72, successPrediction: 81 },
    financials: {
      earningPotential: '$5,000-$15,000/mo',
      timeToFirstRevenue: '1-2 weeks',
      startupCost: '$0-$500',
    },
    market: {
      size: '$4.5B by 2025',
      demandScore: 86,
      competitionLevel: 'Medium',
      growthTrend: '↑ Rising +31%',
    },
    difficulty: 'Easy',
    tools: ['Midjourney', 'Figma', 'Adobe CC', 'Canva Pro'],
  },
  {
    id: 'trend-4',
    title: 'No-Code Development Agency',
    type: 'business',
    description: 'Build MVPs and web applications for startups using no-code tools. Startups are hungry for fast, affordable development.',
    trendingRank: 4,
    scores: { demand: 85, profitability: 80, scalability: 76, successPrediction: 78 },
    financials: {
      earningPotential: '$6,000-$25,000/mo',
      timeToFirstRevenue: '2-3 weeks',
      startupCost: '$200-$1,000',
    },
    market: {
      size: '$21B by 2026',
      demandScore: 85,
      competitionLevel: 'Medium',
      growthTrend: '↑ Rising +52%',
    },
    difficulty: 'Easy',
    tools: ['Webflow', 'Bubble.io', 'Framer', 'Airtable'],
  },
  {
    id: 'trend-5',
    title: 'Corporate AI Skills Training',
    type: 'business',
    description: 'Deliver B2B cohort-based AI skills training to corporate teams. Companies are desperately upskilling employees for the AI era.',
    trendingRank: 5,
    scores: { demand: 92, profitability: 89, scalability: 83, successPrediction: 77 },
    financials: {
      earningPotential: '$10,000-$50,000/cohort',
      timeToFirstRevenue: '3-6 weeks',
      startupCost: '$500-$2,000',
    },
    market: {
      size: '$32B by 2027',
      demandScore: 92,
      competitionLevel: 'Low',
      growthTrend: '↑ Rising +89%',
    },
    difficulty: 'Medium',
    tools: ['Teachable', 'Kajabi', 'Zoom', 'Notion', 'Loom'],
  },
  {
    id: 'trend-6',
    title: 'Niche Job Board Platform',
    type: 'side-hustle',
    description: 'Build a domain-specific job board for a niche community (AI engineers, indie hackers, remote designers). Monetize via listings and newsletters.',
    trendingRank: 6,
    scores: { demand: 78, profitability: 85, scalability: 80, successPrediction: 76 },
    financials: {
      earningPotential: '$1,000-$8,000/mo',
      timeToFirstRevenue: '1-3 weeks',
      startupCost: '$100-$500',
    },
    market: {
      size: '$1.2B by 2025',
      demandScore: 78,
      competitionLevel: 'Low',
      growthTrend: '→ Stable +12%',
    },
    difficulty: 'Easy',
    tools: ['Next.js', 'Stripe', 'Beehiiv', 'Airtable'],
  },
  {
    id: 'trend-7',
    title: 'API Integration Consulting',
    type: 'freelance',
    description: 'Specialize in connecting business tools via APIs and automation. Companies pay premium rates for developers who can integrate their software stack.',
    trendingRank: 7,
    scores: { demand: 87, profitability: 86, scalability: 70, successPrediction: 83 },
    financials: {
      earningPotential: '$8,000-$20,000/mo',
      timeToFirstRevenue: '1-2 weeks',
      startupCost: '$0-$200',
    },
    market: {
      size: '$7.8B by 2026',
      demandScore: 87,
      competitionLevel: 'Low',
      growthTrend: '↑ Rising +38%',
    },
    difficulty: 'Medium',
    tools: ['Zapier', 'Make.com', 'n8n', 'REST APIs', 'Postman'],
  },
  {
    id: 'trend-8',
    title: 'YouTube Automation Channel',
    type: 'side-hustle',
    description: 'Build a faceless YouTube channel in a high-value niche using AI tools for scripting, voiceover, and video generation.',
    trendingRank: 8,
    scores: { demand: 82, profitability: 79, scalability: 85, successPrediction: 68 },
    financials: {
      earningPotential: '$500-$10,000/mo',
      timeToFirstRevenue: '3-6 months',
      startupCost: '$100-$500',
    },
    market: {
      size: 'YouTube: 2B+ users',
      demandScore: 82,
      competitionLevel: 'High',
      growthTrend: '↑ Rising +24%',
    },
    difficulty: 'Easy',
    tools: ['ElevenLabs', 'Pictory', 'InVideo', 'ChatGPT', 'Canva'],
  },
];

// ─── Get Market Data for Skills ───────────────────────────────────────────────
function getMarketDataForSkills(skills) {
  const normalizedSkills = skills.map((s) => s.toLowerCase().trim());
  const marketData = {};

  normalizedSkills.forEach((skill) => {
    const match = Object.entries(MARKET_TRENDS).find(([key]) =>
      skill.includes(key) || key.includes(skill)
    );
    if (match) {
      marketData[skill] = match[1];
    } else {
      marketData[skill] = { growth: 15, demand: 'Medium', avgRate: '$40-80/hr' };
    }
  });

  return marketData;
}

// ─── Calculate Combined Score ─────────────────────────────────────────────────
function calculateMarketScore(skills) {
  const data = getMarketDataForSkills(skills);
  const growthValues = Object.values(data).map((d) => d.growth);
  const avgGrowth = growthValues.reduce((a, b) => a + b, 0) / growthValues.length;

  return {
    marketScore: Math.min(100, Math.round(50 + avgGrowth)),
    avgGrowth: Math.round(avgGrowth),
    topDemandSkill: Object.entries(data).sort((a, b) => b[1].growth - a[1].growth)[0],
    marketData: data,
  };
}

// ─── Get Trending Ideas ───────────────────────────────────────────────────────
function getTrendingIdeas(limit = 8, type = null) {
  let ideas = [...TRENDING_IDEAS];
  if (type) ideas = ideas.filter((i) => i.type === type);
  return ideas.slice(0, limit);
}

// ─── Enrich Idea with Market Data ────────────────────────────────────────────
function enrichIdeaWithMarketData(idea, skills) {
  const marketScore = calculateMarketScore(skills);

  return {
    ...idea,
    marketContext: {
      skillMarketScore: marketScore.marketScore,
      avgSkillGrowth: marketScore.avgGrowth,
      topSkillDemand: marketScore.topDemandSkill ? marketScore.topDemandSkill[0] : null,
      generatedAt: new Date().toISOString(),
    },
  };
}

module.exports = {
  getMarketDataForSkills,
  calculateMarketScore,
  getTrendingIdeas,
  enrichIdeaWithMarketData,
  TRENDING_IDEAS,
};