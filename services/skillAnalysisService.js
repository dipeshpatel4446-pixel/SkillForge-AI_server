// ─── Skill Analysis Service ───────────────────────────────────────────────────

const SKILL_CATEGORIES = {
  frontend: ['react', 'vue', 'angular', 'next.js', 'html', 'css', 'javascript', 'typescript', 'tailwind', 'svelte', 'webflow', 'framer'],
  backend: ['node.js', 'express', 'python', 'django', 'fastapi', 'php', 'laravel', 'ruby', 'rails', 'java', 'spring', 'go', 'rust'],
  mobile: ['react native', 'flutter', 'swift', 'kotlin', 'android', 'ios', 'xamarin'],
  data: ['python', 'r', 'sql', 'pandas', 'numpy', 'tableau', 'power bi', 'excel', 'data analysis', 'statistics'],
  ml_ai: ['machine learning', 'deep learning', 'tensorflow', 'pytorch', 'scikit-learn', 'nlp', 'computer vision', 'ai', 'llm', 'langchain'],
  devops: ['docker', 'kubernetes', 'aws', 'gcp', 'azure', 'ci/cd', 'terraform', 'linux', 'bash', 'devops', 'cloud'],
  design: ['figma', 'adobe xd', 'sketch', 'photoshop', 'illustrator', 'ui/ux', 'graphic design', 'branding', 'motion design'],
  marketing: ['seo', 'google ads', 'facebook ads', 'content marketing', 'email marketing', 'social media', 'copywriting', 'growth hacking'],
  business: ['project management', 'product management', 'business strategy', 'sales', 'crm', 'finance', 'accounting'],
  content: ['content writing', 'blogging', 'video editing', 'youtube', 'podcast', 'photography', 'after effects', 'premiere pro'],
};

const SKILL_SUGGESTIONS = [
  'React.js', 'Python', 'Node.js', 'UI/UX Design', 'Machine Learning',
  'TypeScript', 'Next.js', 'Digital Marketing', 'SEO', 'Copywriting',
  'Video Editing', 'Graphic Design', 'Data Analysis', 'SQL', 'AWS',
  'Docker', 'Figma', 'Tailwind CSS', 'Vue.js', 'Angular',
  'Flutter', 'Swift', 'Kotlin', 'Django', 'FastAPI',
  'Solidity', 'Web3', 'DevOps', 'Kubernetes', 'Terraform',
  'Content Writing', 'Email Marketing', 'Social Media Marketing', 'Product Management',
  'Business Strategy', 'Sales', 'Photography', 'After Effects', 'Premiere Pro',
  'LangChain', 'OpenAI API', 'NLP', 'Computer Vision', 'Power BI',
];

// ─── Categorize Skills ────────────────────────────────────────────────────────
function categorizeSkills(skills) {
  const categories = {};

  skills.forEach((skill) => {
    const normalizedSkill = skill.toLowerCase().trim();
    let foundCategory = 'other';

    for (const [category, keywords] of Object.entries(SKILL_CATEGORIES)) {
      if (keywords.some((kw) => normalizedSkill.includes(kw) || kw.includes(normalizedSkill))) {
        foundCategory = category;
        break;
      }
    }

    if (!categories[foundCategory]) categories[foundCategory] = [];
    categories[foundCategory].push(skill);
  });

  return categories;
}

// ─── Calculate Readiness Score ────────────────────────────────────────────────
function calculateReadinessScore(skills, experienceLevel, budget, timeAvailability) {
  let score = 0;

  // Skills score (0-40)
  const skillScore = Math.min(40, skills.length * 6);
  score += skillScore;

  // Experience score (0-25)
  const expScores = { beginner: 8, intermediate: 15, advanced: 20, expert: 25 };
  score += expScores[experienceLevel] || 15;

  // Budget score (0-20)
  const budgetScores = { zero: 5, low: 10, medium: 15, high: 18, enterprise: 20 };
  score += budgetScores[budget] || 10;

  // Time score (0-15)
  const timeScores = { minimal: 5, parttime: 10, fulltime: 13, dedicated: 15 };
  score += timeScores[timeAvailability] || 10;

  return Math.min(100, score);
}

// ─── Get Skill Suggestions ────────────────────────────────────────────────────
function getSkillSuggestions(query = '', limit = 10) {
  if (!query) return SKILL_SUGGESTIONS.slice(0, limit);

  const q = query.toLowerCase();
  return SKILL_SUGGESTIONS
    .filter((s) => s.toLowerCase().includes(q))
    .slice(0, limit);
}

// ─── Identify Complementary Skills ───────────────────────────────────────────
function getComplementarySkills(existingSkills) {
  const categories = categorizeSkills(existingSkills);
  const suggestions = [];

  const complementMap = {
    frontend: ['TypeScript', 'Next.js', 'Testing (Jest)', 'GraphQL', 'Web Performance'],
    backend: ['Docker', 'PostgreSQL', 'Redis', 'API Design', 'Microservices'],
    data: ['Machine Learning', 'Python', 'SQL Advanced', 'Data Visualization', 'Statistics'],
    ml_ai: ['Python', 'LangChain', 'Vector Databases', 'MLOps', 'Data Engineering'],
    design: ['Framer Motion', 'User Research', 'Design Systems', 'Prototyping', 'Accessibility'],
    marketing: ['Analytics', 'A/B Testing', 'CRO', 'Marketing Automation', 'Video Marketing'],
    business: ['Financial Modeling', 'OKRs', 'Customer Development', 'Fundraising', 'Legal Basics'],
  };

  Object.keys(categories).forEach((cat) => {
    if (complementMap[cat]) {
      suggestions.push(...complementMap[cat]);
    }
  });

  // Remove already-known skills
  const normalizedExisting = existingSkills.map((s) => s.toLowerCase());
  return [...new Set(suggestions)]
    .filter((s) => !normalizedExisting.some((e) => s.toLowerCase().includes(e) || e.includes(s.toLowerCase())))
    .slice(0, 8);
}

module.exports = {
  categorizeSkills,
  calculateReadinessScore,
  getSkillSuggestions,
  getComplementarySkills,
  SKILL_SUGGESTIONS,
};