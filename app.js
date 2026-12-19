(() => {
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

  const PRESETS = {
    frontend: {
      resume: `Alex Rivera
alex.rivera@example.com | github.com/alexrivera | San Francisco, CA

SUMMARY
Frontend Engineer with 4+ years of experience building accessible, high-performance web applications using React, TypeScript, and modern CSS.

EXPERIENCE
Senior Frontend Developer — NovaCloud (2023–Present)
- Architected a modular design system in React and TypeScript, reducing UI development time by 35%.
- Improved Core Web Vitals (LCP from 3.4s to 1.6s) through code splitting, lazy loading, and bundle optimization.
- Built automated unit testing and integration testing suites with Jest and Playwright, reaching 88% coverage.
- Collaborated with product and design teams in Agile sprints to ship 12+ customer-facing features.

Frontend Developer — PixelCraft Studio (2021–2023)
- Developed responsive single-page applications using JavaScript (ES6+), HTML5, CSS3, and Tailwind CSS.
- Integrated REST APIs and GraphQL endpoints with optimistic UI updates.

SKILLS
JavaScript, TypeScript, React, Next.js, HTML5, CSS3, Tailwind CSS, GraphQL, REST API, Git, Jest, Playwright, Web Accessibility (WCAG), CI/CD`,
      jd: `We are hiring a Senior Frontend Engineer to join our core web platform team.

Responsibilities:
- Build fast, accessible, and responsive web applications using React, TypeScript, and Next.js.
- Maintain and evolve our internal design system and reusable UI component library.
- Optimize frontend performance, bundle size, and Core Web Vitals.
- Write reliable unit testing and end-to-end tests (Jest, Playwright, or Cypress).
- Partner closely with backend engineers on REST API and GraphQL contracts, and mentor junior developers.

Requirements:
- 3+ years of experience with React, TypeScript, HTML5, CSS3, and modern JavaScript.
- Strong understanding of web accessibility (WCAG), responsive design, and state management (Redux or Zustand).
- Experience with CI/CD pipelines, Git, and Docker is a plus.`
    },
    data: {
      resume: `Priya Nair
priya.nair@example.com | linkedin.com/in/priyanair | Bengaluru

SUMMARY
Data Analyst skilled in SQL, Python, Tableau, and statistical modeling to turn raw data into actionable business insights.

EXPERIENCE
Data Analyst — FinPulse Analytics (2022–Present)
- Built automated ETL pipelines in Python (pandas, NumPy) and PostgreSQL, saving 10 hours of manual reporting weekly.
- Designed executive KPI dashboards in Tableau tracking retention, churn, and revenue growth across 150k+ users.
- Conducted A/B testing experiments for onboarding flows, increasing conversion rate by 14%.

Junior Analyst — RetailMetrics (2021–2022)
- Cleaned and analyzed sales datasets using SQL and Excel pivot tables.

SKILLS
SQL, PostgreSQL, Python, pandas, NumPy, Tableau, Excel, A/B Testing, Data Visualization, Statistics`,
      jd: `Data Analyst — Growth & Product

Responsibilities:
- Analyze user behavior, funnel conversion, and retention using SQL and Python.
- Design and monitor A/B testing experiments and present statistical findings to stakeholders.
- Build self-serve dashboards in Tableau or Power BI for leadership.
- Partner with data engineering on dbt models and data warehouse quality checks (Snowflake or BigQuery).

Requirements:
- 2+ years in data analysis with strong SQL and Python (pandas) skills.
- Experience with Tableau or Power BI, A/B testing, and data visualization.
- Familiarity with dbt, Snowflake, or Google Analytics is preferred.`
    },
    pm: {
      resume: `Jordan Lee
jordan.lee@example.com | Austin, TX

SUMMARY
Product Manager with 5 years of experience leading cross-functional SaaS teams from discovery through launch.

EXPERIENCE
Product Manager — CloudSync (2022–Present)
- Owned the product roadmap for workflow automation, growing MAU by 42% and ARR by $1.8M.
- Conducted 60+ user research interviews and usability tests to prioritize high-impact features.
- Wrote clear PRDs, defined OKRs, and collaborated with engineering and design in Agile Scrum sprints.

Associate Product Manager — TaskFlow (2020–2022)
- Launched mobile push notifications and onboarding improvements, lifting Day-7 retention by 11%.

SKILLS
Product Management, Product Roadmap, User Research, Agile Scrum, OKRs, PRDs, A/B Testing, SQL, Jira, Stakeholder Management`,
      jd: `Senior Product Manager — B2B SaaS

What you will do:
- Own the end-to-end product strategy and product roadmap for our enterprise collaboration suite.
- Conduct user research, competitive analysis, and customer discovery to identify unmet needs.
- Define success metrics, KPIs, and OKRs, and partner with data analysts on funnel metrics and A/B testing.
- Lead cross-functional execution across engineering, design, and go-to-market teams in Agile Scrum.

Requirements:
- 4+ years of B2B SaaS product management experience.
- Track record of shipping impactful features, writing PRDs, and stakeholder management.
- Familiarity with SQL, Jira, and product analytics tools (Amplitude or Mixpanel).`
    }
  };

  // DOM elements
  const resumeInput = document.getElementById('resumeInput');
  const jdInput = document.getElementById('jdInput');
  const resumeStats = document.getElementById('resumeStats');
  const jdStats = document.getElementById('jdStats');
  const resumeFile = document.getElementById('resumeFile');
  const clearResume = document.getElementById('clearResume');
  const clearJd = document.getElementById('clearJd');
  const presetSelect = document.getElementById('presetSelect');
  const analyzeBtn = document.getElementById('analyzeBtn');
  const exportBtn = document.getElementById('exportBtn');
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');

  const resultsSection = document.getElementById('resultsSection');
  const gaugeFill = document.getElementById('gaugeFill');
  const scoreValue = document.getElementById('scoreValue');
  const scoreLabel = document.getElementById('scoreLabel');
  const scoreSummary = document.getElementById('scoreSummary');
  const breakdownList = document.getElementById('breakdownList');
  const matchedKeywordsEl = document.getElementById('matchedKeywords');
  const missingKeywordsEl = document.getElementById('missingKeywords');
  const matchedCountEl = document.getElementById('matchedCount');
  const missingCountEl = document.getElementById('missingCount');
  const atsChecklistEl = document.getElementById('atsChecklist');
  const recommendationsListEl = document.getElementById('recommendationsList');

  let lastReport = null;

  function normalizeText(text) {
    return text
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

  function extractKeywords(text) {
    const normalized = normalizeText(text);
    const freq = new Map();

    // Capture known multi-word skills first
    for (const phrase of KNOWN_MULTIWORD_SKILLS) {
      const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const matches = normalized.match(new RegExp(`\\b${escaped}\\b`, 'g'));
      if (matches && matches.length > 0) {
        freq.set(phrase, (freq.get(phrase) || 0) + matches.length * 2);
      }
    }

    // Capture unigrams
    const tokens = tokenize(text);
    for (const token of tokens) {
      freq.set(token, (freq.get(token) || 0) + 1);
    }

    // Sort by frequency then alphabetically, cap at top 35 high-signal terms
    return Array.from(freq.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 35)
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
    const words = resumeText.trim() ? resumeText.trim().split(/\s+/).length : 0;
    const hasEmail = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(resumeText);
    const hasMetrics = /(\d+%|\$\d+|\d+\+|\d+x|\d+\s*(users|customers|hours|days|months|years|projects))/i.test(resumeText);
    const normalized = normalizeText(resumeText);
    const verbHits = ACTION_VERBS.filter((v) => new RegExp(`\\b${v}\\b`).test(normalized));
    const hasSections = /(experience|education|skills|summary|projects)/i.test(resumeText);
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

  function analyzeMatch(resumeText, jdText) {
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
    // Scale cosine similarity into a 0-100 intuitive score
    const contextScore = Math.min(100, Math.round(similarityRaw * 165));

    const ats = evaluateAtsReadiness(resumeText);
    const passedChecks = ats.checks.filter((c) => c.pass).length;
    const atsScore = Math.round((passedChecks / ats.checks.length) * 100);

    const impactScore = Math.min(
      100,
      Math.round((ats.verbHits.length / 6) * 60 + (ats.checks[2].pass ? 40 : 0))
    );

    const overall = Math.round(
      keywordScore * 0.5 +
      contextScore * 0.25 +
      atsScore * 0.15 +
      impactScore * 0.1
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
      matched,
      missing,
      ats,
      recommendations
    };
  }

  function getScoreMeta(score) {
    if (score >= 75) {
      return {
        label: 'Strong Match',
        color: 'var(--success)',
        summary: 'Your resume aligns closely with this job description and is ready for tailored polish.'
      };
    }
    if (score >= 50) {
      return {
        label: 'Moderate Match',
        color: 'var(--warn)',
        summary: 'Good foundation, but adding missing skills and sharper metrics will boost ATS ranking.'
      };
    }
    return {
      label: 'Needs Tailoring',
      color: 'var(--danger)',
      summary: 'Several key requirements from the job description are missing or under-emphasized.'
    };
  }

  function renderResults(report) {
    lastReport = report;
    resultsSection.classList.remove('hidden');
    exportBtn.disabled = false;

    const circumference = 2 * Math.PI * 66; // 414.69
    const offset = circumference - (report.overall / 100) * circumference;
    const meta = getScoreMeta(report.overall);

    gaugeFill.style.stroke = meta.color;
    gaugeFill.style.strokeDashoffset = String(offset);
    scoreValue.textContent = `${report.overall}%`;
    scoreLabel.textContent = meta.label;
    scoreLabel.style.color = meta.color;
    scoreSummary.textContent = meta.summary;

    const metrics = [
      {
        name: 'Keyword & Skill Coverage (50% weight)',
        value: report.keywordScore,
        detail: `${report.matched.length} of ${report.matched.length + report.missing.length} extracted JD keywords matched`
      },
      {
        name: 'Contextual Relevance (25% weight)',
        value: report.contextScore,
        detail: 'Overall vocabulary & topic overlap with the job description'
      },
      {
        name: 'ATS Readiness (15% weight)',
        value: report.atsScore,
        detail: `${report.ats.checks.filter((c) => c.pass).length} of ${report.ats.checks.length} formatting & structure checks passed`
      },
      {
        name: 'Action Verbs & Impact (10% weight)',
        value: report.impactScore,
        detail: `${report.ats.verbHits.length} strong action verbs detected`
      }
    ];

    breakdownList.innerHTML = metrics
      .map(
        (m) => `
      <div class="metric-row">
        <div class="metric-head">
          <span>${m.name}</span>
          <span>${m.value}%</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width: ${m.value}%"></div>
        </div>
        <div class="metric-detail">${m.detail}</div>
      </div>`
      )
      .join('');

    matchedCountEl.textContent = String(report.matched.length);
    missingCountEl.textContent = String(report.missing.length);

    matchedKeywordsEl.innerHTML = report.matched.length
      ? report.matched.map((k) => `<span class="tag tag-match">${escapeHtml(k)}</span>`).join('')
      : '<span class="empty-note">No matching keywords found yet.</span>';

    missingKeywordsEl.innerHTML = report.missing.length
      ? report.missing.map((k) => `<span class="tag tag-miss">${escapeHtml(k)}</span>`).join('')
      : '<span class="empty-note">Zero missing keywords — great coverage!</span>';

    atsChecklistEl.innerHTML = report.ats.checks
      .map(
        (c) => `
      <li>
        <span class="check-icon ${c.pass ? 'check-pass' : 'check-fail'}">${c.pass ? '✓' : '✕'}</span>
        <span>${escapeHtml(c.label)}</span>
      </li>`
      )
      .join('');

    recommendationsListEl.innerHTML = report.recommendations
      .map((r) => `<li><span class="check-icon">→</span><span>${escapeHtml(r)}</span></li>`)
      .join('');

    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function updateWordCount(textarea, targetEl) {
    const text = textarea.value.trim();
    const count = text ? text.split(/\s+/).length : 0;
    targetEl.textContent = `${count} word${count === 1 ? '' : 's'}`;
  }

  function exportMarkdownReport() {
    if (!lastReport) return;
    const lines = [
      '# Resume Match Analysis Report',
      '',
      `- **Overall Match Score:** ${lastReport.overall}% (${getScoreMeta(lastReport.overall).label})`,
      `- **Keyword Coverage:** ${lastReport.keywordScore}%`,
      `- **Contextual Relevance:** ${lastReport.contextScore}%`,
      `- **ATS Readiness:** ${lastReport.atsScore}%`,
      `- **Action Verbs & Impact:** ${lastReport.impactScore}%`,
      '',
      `## Matched Keywords (${lastReport.matched.length})`,
      lastReport.matched.length ? lastReport.matched.map((k) => `- ${k}`).join('\n') : '_None_',
      '',
      `## Missing Keywords (${lastReport.missing.length})`,
      lastReport.missing.length ? lastReport.missing.map((k) => `- ${k}`).join('\n') : '_None_',
      '',
      '## Actionable Recommendations',
      ...lastReport.recommendations.map((r) => `- ${r}`),
      ''
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'resume-match-report.md';
    a.click();
    URL.revokeObjectURL(url);
  }

  // Event listeners
  resumeInput.addEventListener('input', () => updateWordCount(resumeInput, resumeStats));
  jdInput.addEventListener('input', () => updateWordCount(jdInput, jdStats));

  resumeFile.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      resumeInput.value = String(reader.result || '');
      updateWordCount(resumeInput, resumeStats);
    };
    reader.readAsText(file);
  });

  clearResume.addEventListener('click', () => {
    resumeInput.value = '';
    updateWordCount(resumeInput, resumeStats);
  });

  clearJd.addEventListener('click', () => {
    jdInput.value = '';
    updateWordCount(jdInput, jdStats);
  });

  presetSelect.addEventListener('change', (e) => {
    const key = e.target.value;
    if (!key || !PRESETS[key]) return;
    resumeInput.value = PRESETS[key].resume;
    jdInput.value = PRESETS[key].jd;
    updateWordCount(resumeInput, resumeStats);
    updateWordCount(jdInput, jdStats);
    renderResults(analyzeMatch(resumeInput.value, jdInput.value));
  });

  analyzeBtn.addEventListener('click', () => {
    const resume = resumeInput.value.trim();
    const jd = jdInput.value.trim();
    if (!resume || !jd) {
      alert('Please paste both your resume and a job description (or choose a Sample Preset above).');
      return;
    }
    renderResults(analyzeMatch(resume, jd));
  });

  exportBtn.addEventListener('click', exportMarkdownReport);

  themeToggle.addEventListener('click', () => {
    const html = document.documentElement;
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    themeIcon.textContent = next === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('rma-theme', next);
  });

  // Restore saved theme
  const savedTheme = localStorage.getItem('rma-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
  }
})();
