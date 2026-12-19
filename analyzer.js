(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ResumeAnalyzer = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const STOPWORDS = new Set([
    'a', 'an', 'the', 'and', 'or', 'but', 'if', 'then', 'else', 'when', 'at', 'by',
    'for', 'from', 'in', 'into', 'of', 'on', 'to', 'with', 'without', 'as', 'is',
    'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does',
    'did', 'will', 'would', 'should', 'could', 'can', 'may', 'might', 'must', 'shall',
    'this', 'that', 'these', 'those', 'it', 'its', 'they', 'them', 'their', 'we',
    'our', 'you', 'your', 'i', 'me', 'my', 'he', 'she', 'his', 'her', 'who', 'whom',
    'which', 'what', 'where', 'why', 'how', 'all', 'any', 'both', 'each', 'few',
    'more', 'most', 'other', 'some', 'such', 'no', 'nor', 'not', 'only', 'own',
    'same', 'so', 'than', 'too', 'very', 'just', 'about', 'above', 'after', 'again',
    'against', 'between', 'during', 'before', 'below', 'under', 'over', 'out', 'up',
    'down', 'off', 'through', 'until', 'while', 'work', 'working', 'experience',
    'years', 'year', 'ability', 'strong', 'skills', 'skill', 'team', 'teams',
    'role', 'position', 'company', 'looking', 'seeking', 'ideal', 'candidate',
    'required', 'preferred', 'plus', 'including', 'using', 'used', 'well', 'good',
    'great', 'excellent', 'high', 'new', 'across', 'within', 'ensure', 'build',
    'building', 'help', 'support', 'join', 'responsible', 'responsibilities',
    'requirements', 'qualifications', 'bachelor', 'degree', 'etc', 'also', 'need'
  ]);

  const ACTION_VERBS = [
    'architected', 'automated', 'built', 'collaborated', 'created', 'decreased',
    'delivered', 'deployed', 'designed', 'developed', 'drove', 'engineered',
    'established', 'expanded', 'improved', 'increased', 'launched', 'led',
    'managed', 'mentored', 'migrated', 'optimized', 'orchestrated', 'reduced',
    'refactored', 'scaled', 'shipped', 'spearheaded', 'streamlined', 'tested'
  ];

  const KNOWN_MULTIWORD_SKILLS = [
    'machine learning', 'deep learning', 'natural language processing', 'data analysis',
    'data visualization', 'project management', 'product management', 'agile scrum',
    'ci/cd', 'rest api', 'restful apis', 'graphql', 'unit testing', 'integration testing',
    'test driven development', 'design systems', 'responsive design', 'web accessibility',
    'cloud computing', 'system design', 'version control', 'cross functional',
    'stakeholder management', 'a/b testing', 'user research', 'sql server',
    'power bi', 'google analytics', 'node.js', 'next.js', 'react.js', 'vue.js',
    'tailwind css', 'spring boot', 'react native'
  ];

  const DEFAULT_WEIGHTS = Object.freeze({
    keyword: 50,
    context: 25,
    ats: 15,
    impact: 10
  });

  function normalizeText(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/[’']/g, "'")
      .replace(/[^a-z0-9+#./\s-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function tokenize(text) {
    const normalized = normalizeText(text);
    if (!normalized) return [];
    return normalized
      .split(/\s+/)
      .map((t) => t.replace(/^[.-]+|[.-]+$/g, ''))
      .filter((t) => t.length > 1 && !STOPWORDS.has(t) && !/^\d+$/.test(t));
  }

  function extractKeywords(text, limit = 35) {
    const normalized = normalizeText(text);
    const freq = new Map();

    for (const phrase of KNOWN_MULTIWORD_SKILLS) {
      const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const matches = normalized.match(new RegExp(`\\b${escaped}\\b`, 'g'));
      if (matches && matches.length > 0) {
        freq.set(phrase, (freq.get(phrase) || 0) + matches.length * 2);
      }
    }

    const tokens = tokenize(text);
    for (const token of tokens) {
      freq.set(token, (freq.get(token) || 0) + 1);
    }

    return Array.from(freq.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, limit)
      .map(([term]) => term);
  }

  function cosineSimilarity(tokensA, tokensB) {
    if (!tokensA.length || !tokensB.length) return 0;
    const freqA = new Map();
    const freqB = new Map();
    for (const t of tokensA) freqA.set(t, (freqA.get(t) || 0) + 1);
    for (const t of tokensB) freqB.set(t, (freqB.get(t) || 0) + 1);

    let dot = 0;
    let magA = 0;
    let magB = 0;
    for (const [k, v] of freqA) {
      magA += v * v;
      if (freqB.has(k)) dot += v * freqB.get(k);
    }
    for (const v of freqB.values()) magB += v * v;

    if (magA === 0 || magB === 0) return 0;
    return dot / (Math.sqrt(magA) * Math.sqrt(magB));
  }

  function evaluateAtsReadiness(resumeText) {
    const text = String(resumeText || '');
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const hasEmail = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(text);
    const hasMetrics = /(\d+%|\$\d+|\d+\+|\d+x|\d+\s*(users|customers|hours|days|months|years|projects))/i.test(text);
    const normalized = normalizeText(text);
    const verbHits = ACTION_VERBS.filter((v) => new RegExp(`\\b${v}\\b`).test(normalized));
    const hasSections = /(experience|education|skills|summary|projects)/i.test(text);
    const goodLength = words >= 150 && words <= 1100;

    return {
      words,
      verbHits,
      checks: [
        {
          label: 'Contact email detected',
          pass: hasEmail,
          tip: 'Include a professional email address near the top of your resume.'
        },
        {
          label: 'Clear section headings (Experience, Skills, Education)',
          pass: hasSections,
          tip: 'Use standard ATS-friendly headings like Experience, Skills, and Education.'
        },
        {
          label: `Quantified achievements & metrics (${hasMetrics ? 'found' : 'none found'})`,
          pass: hasMetrics,
          tip: 'Add numbers, percentages, or scale (e.g., "reduced latency by 30%").'
        },
        {
          label: `Strong action verbs (${verbHits.length} found)`,
          pass: verbHits.length >= 4,
          tip: 'Start bullet points with strong action verbs like Built, Led, Optimized, or Shipped.'
        },
        {
          label: `Optimal resume length (${words} words)`,
          pass: goodLength,
          tip: 'Aim for roughly 250–900 words for a crisp 1–2 page resume.'
        }
      ]
    };
  }

  function normalizeWeights(customWeights) {
    const raw = { ...DEFAULT_WEIGHTS, ...(customWeights || {}) };
    const k = Math.max(0, Number(raw.keyword) || 0);
    const c = Math.max(0, Number(raw.context) || 0);
    const a = Math.max(0, Number(raw.ats) || 0);
    const i = Math.max(0, Number(raw.impact) || 0);
    const sum = k + c + a + i;

    if (sum <= 0) {
      return { keyword: 0.5, context: 0.25, ats: 0.15, impact: 0.1, pct: { ...DEFAULT_WEIGHTS } };
    }
    return {
      keyword: k / sum,
      context: c / sum,
      ats: a / sum,
      impact: i / sum,
      pct: {
        keyword: Math.round((k / sum) * 100),
        context: Math.round((c / sum) * 100),
        ats: Math.round((a / sum) * 100),
        impact: Math.round((i / sum) * 100)
      }
    };
  }

  function analyzeMatch(resumeText, jdText, customWeights) {
    const jdKeywords = extractKeywords(jdText);
    const normalizedResume = normalizeText(resumeText);
    const resumeTokens = tokenize(resumeText);
    const resumeTokenSet = new Set(resumeTokens);

    const matched = [];
    const missing = [];

    for (const kw of jdKeywords) {
      const found = kw.includes(' ')
        ? normalizedResume.includes(kw)
        : resumeTokenSet.has(kw) || normalizedResume.includes(kw);
      if (found) matched.push(kw);
      else missing.push(kw);
    }

    const keywordScore = jdKeywords.length
      ? Math.round((matched.length / jdKeywords.length) * 100)
      : 0;

    const jdTokens = tokenize(jdText);
    const similarityRaw = cosineSimilarity(resumeTokens, jdTokens);
    const contextScore = Math.min(100, Math.round(similarityRaw * 165));

    const ats = evaluateAtsReadiness(resumeText);
    const passedChecks = ats.checks.filter((c) => c.pass).length;
    const atsScore = Math.round((passedChecks / ats.checks.length) * 100);

    const impactScore = Math.min(
      100,
      Math.round((ats.verbHits.length / 6) * 60 + (ats.checks[2].pass ? 40 : 0))
    );

    const weights = normalizeWeights(customWeights);
    const overall = Math.round(
      keywordScore * weights.keyword +
      contextScore * weights.context +
      atsScore * weights.ats +
      impactScore * weights.impact
    );

    const recommendations = [];
    if (missing.length > 0) {
      recommendations.push(
        `Incorporate high-priority missing keywords naturally where accurate: ${missing.slice(0, 6).join(', ')}.`
      );
    }
    for (const check of ats.checks) {
      if (!check.pass) recommendations.push(check.tip);
    }
    if (overall >= 75 && recommendations.length === 0) {
      recommendations.push('Strong alignment! Tailor your top 2–3 summary bullets to mirror the exact phrasing of the job title.');
    }

    return {
      overall,
      keywordScore,
      contextScore,
      atsScore,
      impactScore,
      weights: weights.pct,
      matched,
      missing,
      ats,
      recommendations
    };
  }

  return {
    DEFAULT_WEIGHTS,
    normalizeText,
    tokenize,
    extractKeywords,
    cosineSimilarity,
    evaluateAtsReadiness,
    normalizeWeights,
    analyzeMatch
  };
});
