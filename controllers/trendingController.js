const { TRENDING_DATA } = require('../data/trendingData');
const SKILL_DEMAND = [
  { category: 'AI & Tech', skills: [
    { name: 'LLM Fine-tuning', demand: 'Critical', score: 98, growth: '+400%' },
    { name: 'Prompt Engineering', demand: 'Critical', score: 96, growth: '+380%' },
    { name: 'Rust Programming', demand: 'High', score: 88, growth: '+160%' },
    { name: 'WebAssembly', demand: 'Growing', score: 75, growth: '+120%' },
    { name: 'Kubernetes', demand: 'Stable', score: 70, growth: '+40%' }
  ]},
  { category: 'Creative', skills: [
    { name: 'AI Image Generation', demand: 'Critical', score: 94, growth: '+350%' },
    { name: '3D Motion Design', demand: 'High', score: 86, growth: '+200%' },
    { name: 'UX Writing', demand: 'Growing', score: 78, growth: '+90%' },
    { name: 'Brand Strategy', demand: 'Growing', score: 74, growth: '+60%' },
    { name: 'Video Editing', demand: 'Stable', score: 65, growth: '+30%' }
  ]},
  { category: 'Business', skills: [
    { name: 'AI Business Consulting', demand: 'Critical', score: 97, growth: '+420%' },
    { name: 'No-Code Development', demand: 'High', score: 85, growth: '+180%' },
    { name: 'Growth Hacking', demand: 'Growing', score: 76, growth: '+80%' },
    { name: 'Product Management', demand: 'Growing', score: 73, growth: '+55%' },
    { name: 'Email Marketing', demand: 'Stable', score: 62, growth: '+20%' }
  ]}
];

// @desc    Get trending ideas
// @route   GET /api/trending
const getTrending = async (req, res) => {
  try {
    const { category, limit = 8 } = req.query;
    
    let data = TRENDING_DATA;
    if (category) {
      data = data.filter(item => item.category === category);
    }
    
    res.json({
      success: true,
      trending: data.slice(0, parseInt(limit)),
      skillDemand: SKILL_DEMAND,
      categories: [...new Set(TRENDING_DATA.map(t => t.category))],
      lastUpdated: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching trending data.' });
  }
};

// @desc    Get market intelligence
// @route   GET /api/trending/market-intel
const getMarketIntel = async (req, res) => {
  try {
    const marketData = {
      globalMarkets: [
        { name: 'AI Software', size: '$1.8T', growth: '+38%', trend: 'rising', opportunity: 'High' },
        { name: 'Freelance Economy', size: '$455B', growth: '+15%', trend: 'rising', opportunity: 'High' },
        { name: 'E-learning', size: '$400B', growth: '+20%', trend: 'rising', opportunity: 'High' },
        { name: 'No-Code Tools', size: '$45B', growth: '+28%', trend: 'rising', opportunity: 'High' },
        { name: 'Creator Economy', size: '$250B', growth: '+22%', trend: 'rising', opportunity: 'Medium' }
      ],
      hotNiches: [
        { niche: 'AI for Healthcare', competition: 'Low', demand: 95, entryBarrier: 'Medium' },
        { niche: 'Green Tech SaaS', competition: 'Low', demand: 88, entryBarrier: 'Low' },
        { niche: 'EdTech for Adults', competition: 'Medium', demand: 85, entryBarrier: 'Low' },
        { niche: 'Legal AI Tools', competition: 'Low', demand: 90, entryBarrier: 'High' },
        { niche: 'Financial Wellness Apps', competition: 'Medium', demand: 82, entryBarrier: 'Medium' }
      ],
      platformTrends: [
        { platform: 'LinkedIn', trend: 'B2B leads up 45%', bestFor: 'Consulting, SaaS' },
        { platform: 'TikTok', trend: 'Creator monetization up 120%', bestFor: 'Consumer products, Personal brand' },
        { platform: 'Upwork', trend: 'AI skills premium at 3x normal rate', bestFor: 'Freelancing, Consulting' },
        { platform: 'Product Hunt', trend: '40% more launches vs last year', bestFor: 'SaaS, Tools, Apps' }
      ]
    };

    res.json({ success: true, marketData });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching market intelligence.' });
  }
};

module.exports = { getTrending, getMarketIntel };