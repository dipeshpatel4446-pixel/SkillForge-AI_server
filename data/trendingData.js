const TRENDING_DATA = [
  { 
    id: 'ai-agent-automation', 
    dbId: 'ai-agent-automation', 
    icon: '🤖', 
    title: 'AI Agent Automation Services', 
    type: 'startup', 
    growth: '+340%', 
    description: 'Build custom AI agents for SMBs to automate workflows. Massive blue ocean with no dominant player.', 
    tagline: 'Automate the Mundane with Custom AI Agents.',
    tags: ['AI', 'Automation', 'SaaS'], 
    demandScore: 95, 
    earningPotential: '$5K–$25K/mo', 
    difficulty: 'Medium', 
    relatedSkills: ['Python', 'LangChain', 'API Integration'], 
    rank: 1, 
    category: 'AI & Tech',
    market: { 
      size: '$1.8T (2030)', 
      demandScore: 95, 
      competitionLevel: 'Low',
      growthTrend: '↑ Hyper-Growth',
      targetAudience: 'Small to Medium Businesses (SMBs) looking to reduce overhead.',
      insight: 'Most SMBs know they need AI but have no idea how to implement it. Being the bridge is a massive opportunity.' 
    },
    financials: { 
      earningPotential: '$5K–$25K/mo', 
      timeToFirstRevenue: '2-4 weeks', 
      startupCost: '$0', 
      revenueModels: ['Monthly Retainer', 'Setup Fee ($2k+)', 'Performance-based Sharing'] 
    },
    scores: { 
      demand: 95, 
      profitability: 92, 
      scalability: 88, 
      successPrediction: 85,
      validationScore: 90
    },
    tools: ['OpenAI API', 'LangChain', 'n8n', 'Make.com', 'Python'],
    techStack: ['Python', 'React', 'FastAPI', 'Docker'],
    mvpFeatures: [
      'Basic lead qualification agent',
      'Customer support FAQ bot',
      'Internal documentation search'
    ],
    roadmap: [
      { 
        phase: 'week1', 
        duration: 'Day 1-7', 
        title: 'Outreach & Niche', 
        tasks: ['Pick 1 specific niche (e.g., HVAC)', 'Build 1 demo agent', 'Cold outreach to 20 business owners'] 
      },
      { 
        phase: 'week2', 
        duration: 'Day 8-14', 
        title: 'Alpha Pilots', 
        tasks: ['Onboard 2 free pilot clients', 'Gather data & feedback', 'Refine the agent prompts'] 
      },
      { 
        phase: 'week3', 
        duration: 'Day 15-21', 
        title: 'Paid Beta', 
        tasks: ['Convert pilots to paid', 'Launch simple landing page', 'Automate lead gen for yourself'] 
      },
      { 
        phase: 'month1', 
        duration: 'Day 22-30', 
        title: 'Scaling', 
        tasks: ['Hire first VA for outreach', 'Standardize your "Agent Template"', 'Ask for testimonials'] 
      }
    ],
    competitors: [
      { name: 'Standard SaaS', pricing: '$49/mo', weakness: 'Generic, not customized to business data.', marketShare: 'High' },
      { name: 'Big Tech Agencies', pricing: '$50k+', weakness: 'Too expensive for SMBs.', marketShare: 'Low' }
    ],
    differentiationStrategy: 'Focus on "Custom-built for YOUR business" at an affordable setup fee + retainer model. Provide a personalized ROI calculation in every pitch.',
    domainIdeas: ['agentauto.ai', 'smbai.tools', 'custombots.io']
  },
  { 
    id: 'ai-brand-studio', 
    dbId: 'ai-brand-studio', 
    icon: '🎨', 
    title: 'AI-Powered Brand Identity Studio', 
    type: 'freelance', 
    growth: '+180%', 
    description: 'Combine Midjourney + design skills to deliver full brand packages (logos, palettes, social assets) in days instead of weeks.', 
    tagline: 'Elite Branding, Accelerated by AI.',
    tags: ['Design', 'AI', 'Branding'], 
    demandScore: 88, 
    earningPotential: '$3K–$12K/mo', 
    difficulty: 'Easy', 
    relatedSkills: ['Figma', 'Midjourney', 'Branding'], 
    rank: 2, 
    category: 'Creative',
    market: { 
      size: '$45B Creative Services', 
      demandScore: 88, 
      competitionLevel: 'Medium',
      growthTrend: '↗ Emerging',
      targetAudience: 'Early-stage founders and small businesses needing quick launch assets.',
      insight: 'Founders hate waiting 4 weeks for a logo. Offering a 48-hour turn-around with AI is a high-demand hook.' 
    },
    financials: { 
      earningPotential: '$3K–$12K/mo', 
      timeToFirstRevenue: '1 week', 
      startupCost: '$30 (Midjourney sub)', 
      revenueModels: ['Package-based ($499-$1999)', 'Rush Delivery Fees', 'Brand Refresh Subscription'] 
    },
    scores: { 
      demand: 88, 
      profitability: 85, 
      scalability: 75, 
      successPrediction: 80,
      validationScore: 82
    },
    tools: ['Midjourney', 'Adobe Firefly', 'Figma', 'Relume'],
    techStack: ['Figma', 'Canva SDK', 'AI Prompting'],
    mvpFeatures: [
      '3 Logo concepts in 24h',
      'Full brand style guide',
      'Social media starter pack'
    ],
    roadmap: [
      { phase: 'week1', duration: 'Day 1-7', title: 'Portfolio Build', tasks: ['Create 5 fake brand portfolios', 'Launch Instagram/X presence', 'Set up payment link via Stripe'] },
      { phase: 'week2', duration: 'Day 8-14', title: 'First Clients', tasks: ['DM 50 local businesses', 'Offer 1 free logo for testimonial', 'Refine prompt library'] }
    ],
    competitors: [
      { name: 'Traditional Agencies', pricing: '$5k+', weakness: 'Very slow turnaround times.', marketShare: 'High' }
    ],
    differentiationStrategy: 'Market yourself as the "48-Hour Brand Studio". Speed is your primary differentiator while maintaining high-end AI-assisted quality.',
    domainIdeas: ['brandfast.ai', 'studioai.design', 'instantbrand.co']
  },
  {
    id: 'ai-dubbing-content',
    dbId: 'ai-dubbing-content',
    icon: '🌍',
    title: 'AI Global Content Localization',
    type: 'startup',
    growth: '+210%',
    description: 'Use ElevenLabs + HeyGen to localize YouTube/TikTok content for international markets in 20+ languages.',
    tagline: 'Go Global Instantly with AI Dubbing.',
    tags: ['Video', 'Global', 'Content'],
    demandScore: 92,
    earningPotential: '$4K–$18K/mo',
    difficulty: 'Medium',
    relatedSkills: ['Video Editing', 'AI Tools', 'Marketing'],
    rank: 3,
    category: 'Content Services',
    market: {
      size: '$5.5B (2025)',
      demandScore: 92,
      competitionLevel: 'Low',
      growthTrend: '↑ Rising',
      targetAudience: 'English-speaking creators wanting to reach Spanish, Hindi, or Chinese markets.',
      insight: 'Creators are desperate for global reach but hate the cost of traditional dubbing.'
    },
    financials: {
      earningPotential: '$4K–$18K/mo',
      timeToFirstRevenue: '2 weeks',
      startupCost: '$100',
      revenueModels: ['Per-video fee', 'Monthly channel localization retainer', 'Rev-share on new channels']
    },
    scores: { demand: 92, profitability: 88, scalability: 94, successPrediction: 82, validationScore: 89 },
    tools: ['ElevenLabs', 'HeyGen', 'CapCut', 'ChatGPT'],
    techStack: ['Python Scripting', 'FFmpeg', 'AI APIs'],
    mvpFeatures: ['Perfect lip-sync dubbing', 'Culturally adapted metadata', 'Multi-language shorts'],
    roadmap: [
      { phase: 'week1', title: 'Demo Clips', tasks: ['Translate 3 viral clips', 'Reach out to 10 mid-size creators', 'Set up portfolio page'] }
    ],
    competitors: [{ name: 'Manual Agencies', pricing: '$200/min', weakness: 'Extremely expensive and slow.', marketShare: 'Medium' }],
    differentiationStrategy: 'Offer a "Sample Minute" for free. The quality of AI lip-sync is now so good it sells itself.',
    domainIdeas: ['globalthread.ai', 'dubwise.io', 'viralglobal.co']
  },
  {
    id: 'eco-audit-ai',
    dbId: 'eco-audit-ai',
    icon: '🌱',
    title: 'Eco-Compliance Audit AI',
    type: 'startup',
    growth: '+115%',
    description: 'Automated sustainability and compliance auditing tool for e-commerce brands using supply chain data.',
    tagline: 'Automate Sustainability Compliance.',
    tags: ['ClimateTech', 'SaaS', 'Compliance'],
    demandScore: 84,
    earningPotential: '$10K–$50K/mo',
    difficulty: 'Hard',
    relatedSkills: ['Data Science', 'Backend Dev', 'Sustainability'],
    rank: 4,
    category: 'SaaS',
    market: {
      size: '$12B GHG Accounting',
      demandScore: 84,
      competitionLevel: 'Low',
      growthTrend: '↑ High Regulation',
      targetAudience: 'D2C brands needing to prove eco-claims for EU/US regulations.',
      insight: 'New regulations are making sustainability reporting mandatory, not optional.'
    },
    financials: {
      earningPotential: '$10K–$50K/mo',
      timeToFirstRevenue: '8-12 weeks',
      startupCost: '$500',
      revenueModels: ['Tiered SaaS sub', 'Annual Audit Certificate Fee']
    },
    scores: { demand: 84, profitability: 95, scalability: 96, successPrediction: 70, validationScore: 85 },
    tools: ['Python', 'AWS', 'PostgreSQL', 'API First'],
    techStack: ['Node.js', 'Python', 'React', 'MongoDB'],
    mvpFeatures: ['Carbon footprint calculator', 'Supply chain risk map', 'Auto-generated ESG report'],
    roadmap: [
      { phase: 'week1', title: 'Regulatory Mapping', tasks: ['Study EU Green Claims Directive', 'Map 50 eco-certification requirements'] }
    ],
    competitors: [{ name: 'Watershed', pricing: '$50k+', weakness: 'Too complex/expensive for mid-market.', marketShare: 'Low' }],
    differentiationStrategy: 'Focus on "Compliance in One Click" specifically for Shopify/Amazon sellers.',
    domainIdeas: ['ecoaudit.ai', 'greencert.io', 'traceproof.co']
  },
  {
    id: 'legal-ease-ai',
    dbId: 'legal-ease-ai',
    icon: '⚖️',
    title: 'Legal-Ease Consumer AI',
    type: 'business',
    growth: '+95%',
    description: 'AI tool that scans long-form TOS and contracts to identify hidden fees, privacy risks, and cancellation traps.',
    tagline: 'Your Personal Legal Shield.',
    tags: ['LegalTech', 'Consumer', 'AI'],
    demandScore: 78,
    earningPotential: '$2K–$8K/mo',
    difficulty: 'Medium',
    relatedSkills: ['NLP', 'Frontend', 'Legal Knowledge'],
    rank: 5,
    category: 'Consumer App',
    market: {
      size: '$2B B2C LegalTech',
      demandScore: 78,
      competitionLevel: 'Low',
      growthTrend: '→ Stable',
      targetAudience: 'Everyday consumers signing gym, software, or rental contracts.',
      insight: '99% of people don\'t read the TOS. A "Red Flag" highlighter has massive viral potential.'
    },
    financials: {
      earningPotential: '$2K–$8K/mo',
      timeToFirstRevenue: '3-5 weeks',
      startupCost: '$50',
      revenueModels: ['Freemium (Individual)', 'B2B API for consumer apps']
    },
    scores: { demand: 78, profitability: 82, scalability: 90, successPrediction: 75, validationScore: 80 },
    tools: ['Claude API', 'Chrome Extension SDK', 'React'],
    techStack: ['TypeScript', 'FastAPI', 'Next.js'],
    mvpFeatures: ['One-click red flag scan', 'Risk score 1-100', 'Plain-English summary'],
    roadmap: [
      { phase: 'week1', title: 'Extension MVP', tasks: ['Build basic Chrome wrapper', 'Integrate Claude 3.5 Sonnet', 'Test on 10 common TOS'] }
    ],
    competitors: [{ name: 'Donotpay', pricing: '$36/3mo', weakness: 'Broad focus, often buggy for specific TOS.', marketShare: 'Medium' }],
    differentiationStrategy: 'Specialized focus on "Hidden Costs" and "Privacy Traps" in a simple extension format.',
    domainIdeas: ['legalease.ai', 'riskscanner.io', 'toshero.co']
  },
  {
    id: 'smart-prop-manager',
    dbId: 'smart-prop-manager',
    icon: '🏠',
    title: 'Smart Rental Predictor',
    type: 'startup',
    growth: '+150%',
    description: 'Predictive maintenance and guest sentiment analysis for short-term rental hosts (Airbnb/VRBO).',
    tagline: 'Prevent Problems Before Guests Complain.',
    tags: ['Real Estate', 'AI', 'Maintenance'],
    demandScore: 82,
    earningPotential: '$5K–$20K/mo',
    difficulty: 'Hard',
    relatedSkills: ['Data Engineering', 'React', 'Property MGMT'],
    rank: 6,
    category: 'SaaS',
    market: {
      size: '$90B Vacay Rental Market',
      demandScore: 82,
      competitionLevel: 'Low',
      growthTrend: '↑ Emerging',
      targetAudience: 'Airbnb hosts with 5+ properties needing to maintain ratings.',
      insight: 'One bad review about a broken AC can cost a host $2,000 in lost bookings.'
    },
    financials: {
      earningPotential: '$5K–$20K/mo',
      timeToFirstRevenue: '6-8 weeks',
      startupCost: '$200',
      revenueModels: ['Per-property monthly sub ($19/mo)']
    },
    scores: { demand: 82, profitability: 90, scalability: 92, successPrediction: 70, validationScore: 83 },
    tools: ['Python', 'Node.js', 'PostgreSQL', 'Stripe'],
    techStack: ['Node.js', 'Python', 'React', 'Inbound SMS API'],
    mvpFeatures: ['Auto-sentiment from reviews', 'Maintenance task tracker', 'Competitor pricing alerts'],
    roadmap: [
      { phase: 'week1', title: 'Data Scraping', tasks: ['Scrape 10,000 Airbnb reviews', 'Train basic sentiment model', 'Pitch 5 local hosts'] }
    ],
    competitors: [{ name: 'PriceLabs', pricing: '$20/mo', weakness: 'Focuses only on pricing, not operations.', marketShare: 'High' }],
    differentiationStrategy: 'The only "Operational Quality" tool for hosts. Fix the rating, not just the price.',
    domainIdeas: ['proppredict.ai', 'hostwise.io', 'rentalhero.co']
  }
];

module.exports = { TRENDING_DATA };
