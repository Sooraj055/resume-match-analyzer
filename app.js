(() => {
  'use strict';

  const Analyzer = window.ResumeAnalyzer;
  if (!Analyzer) {
    throw new Error('ResumeAnalyzer module failed to load.');
  }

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

  // Weight controls
  const wKeyword = document.getElementById('wKeyword');
  const wContext = document.getElementById('wContext');
  const wAts = document.getElementById('wAts');
  const wImpact = document.getElementById('wImpact');
  const wKeywordVal = document.getElementById('wKeywordVal');
  const wContextVal = document.getElementById('wContextVal');
  const wAtsVal = document.getElementById('wAtsVal');
  const wImpactVal = document.getElementById('wImpactVal');
  const weightsSummaryText = document.getElementById('weightsSummaryText');
  const resetWeightsBtn = document.getElementById('resetWeightsBtn');

  // Results elements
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
  let pdfJsPromise = null;

  function getCustomWeights() {
    return {
      keyword: Number(wKeyword.value),
      context: Number(wContext.value),
      ats: Number(wAts.value),
      impact: Number(wImpact.value)
    };
  }

  function updateWeightDisplay(recompute = false) {
    const raw = getCustomWeights();
    const norm = Analyzer.normalizeWeights(raw).pct;
    wKeywordVal.textContent = String(raw.keyword);
    wContextVal.textContent = String(raw.context);
    wAtsVal.textContent = String(raw.ats);
    wImpactVal.textContent = String(raw.impact);
    weightsSummaryText.textContent = `${norm.keyword}% Keywords · ${norm.context}% Context · ${norm.ats}% ATS · ${norm.impact}% Impact`;

    if (recompute && lastReport && resumeInput.value.trim() && jdInput.value.trim()) {
      renderResults(Analyzer.analyzeMatch(resumeInput.value, jdInput.value, raw), false);
    }
  }

  async function extractPdfText(file) {
    if (!pdfJsPromise) {
      pdfJsPromise = import('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.8.69/build/pdf.min.mjs').then((pdfjs) => {
        pdfjs.GlobalWorkerOptions.workerSrc =
          'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.8.69/build/pdf.worker.min.mjs';
        return pdfjs;
      });
    }
    const pdfjs = await pdfJsPromise;
    const buffer = await file.arrayBuffer();
    const pdf = await pdfjs.getDocument({ data: buffer }).promise;
    const pages = [];
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const strings = content.items.map((item) => ('str' in item ? item.str : ''));
      pages.push(strings.join(' '));
    }
    return { text: pages.join('\n\n'), numPages: pdf.numPages };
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

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderResults(report, shouldScroll = true) {
    lastReport = report;
    resultsSection.classList.remove('hidden');
    exportBtn.disabled = false;

    const circumference = 2 * Math.PI * 66;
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
        name: `Keyword & Skill Coverage (${report.weights.keyword}% weight)`,
        value: report.keywordScore,
        detail: `${report.matched.length} of ${report.matched.length + report.missing.length} extracted JD keywords matched`
      },
      {
        name: `Contextual Relevance (${report.weights.context}% weight)`,
        value: report.contextScore,
        detail: 'Overall vocabulary & topic overlap with the job description'
      },
      {
        name: `ATS Readiness (${report.weights.ats}% weight)`,
        value: report.atsScore,
        detail: `${report.ats.checks.filter((c) => c.pass).length} of ${report.ats.checks.length} formatting & structure checks passed`
      },
      {
        name: `Action Verbs & Impact (${report.weights.impact}% weight)`,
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

    if (shouldScroll) {
      resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function updateWordCount(textarea, targetEl, suffix = '') {
    const text = textarea.value.trim();
    const count = text ? text.split(/\s+/).length : 0;
    targetEl.textContent = `${count} word${count === 1 ? '' : 's'}${suffix}`;
  }

  function exportMarkdownReport() {
    if (!lastReport) return;
    const lines = [
      '# Resume Match Analysis Report',
      '',
      `- **Overall Match Score:** ${lastReport.overall}% (${getScoreMeta(lastReport.overall).label})`,
      `- **Keyword Coverage (${lastReport.weights.keyword}%):** ${lastReport.keywordScore}%`,
      `- **Contextual Relevance (${lastReport.weights.context}%):** ${lastReport.contextScore}%`,
      `- **ATS Readiness (${lastReport.weights.ats}%):** ${lastReport.atsScore}%`,
      `- **Action Verbs & Impact (${lastReport.weights.impact}%):** ${lastReport.impactScore}%`,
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

  resumeFile.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.name.toLowerCase().endsWith('.pdf') || file.type === 'application/pdf') {
      resumeStats.textContent = 'Parsing PDF…';
      try {
        const { text, numPages } = await extractPdfText(file);
        resumeInput.value = text;
        updateWordCount(resumeInput, resumeStats, ` (${numPages} PDF page${numPages === 1 ? '' : 's'})`);
      } catch (err) {
        resumeStats.textContent = 'PDF parse failed';
        alert('Could not parse this PDF in the browser (check your internet connection for PDF.js or paste the text directly).');
      }
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      resumeInput.value = String(reader.result || '');
      updateWordCount(resumeInput, resumeStats);
    };
    reader.readAsText(file);
  });

  clearResume.addEventListener('click', () => {
    resumeInput.value = '';
    resumeFile.value = '';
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
    renderResults(Analyzer.analyzeMatch(resumeInput.value, jdInput.value, getCustomWeights()));
  });

  [wKeyword, wContext, wAts, wImpact].forEach((slider) => {
    slider.addEventListener('input', () => updateWeightDisplay(true));
  });

  resetWeightsBtn.addEventListener('click', () => {
    wKeyword.value = String(Analyzer.DEFAULT_WEIGHTS.keyword);
    wContext.value = String(Analyzer.DEFAULT_WEIGHTS.context);
    wAts.value = String(Analyzer.DEFAULT_WEIGHTS.ats);
    wImpact.value = String(Analyzer.DEFAULT_WEIGHTS.impact);
    updateWeightDisplay(true);
  });

  analyzeBtn.addEventListener('click', () => {
    const resume = resumeInput.value.trim();
    const jd = jdInput.value.trim();
    if (!resume || !jd) {
      alert('Please paste both your resume and a job description (or choose a Sample Preset above).');
      return;
    }
    renderResults(Analyzer.analyzeMatch(resume, jd, getCustomWeights()));
  });

  exportBtn.addEventListener('click', exportMarkdownReport);

  themeToggle.addEventListener('click', () => {
    const html = document.documentElement;
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    themeIcon.textContent = next === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('rma-theme', next);
  });

  const savedTheme = localStorage.getItem('rma-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
  }

  updateWeightDisplay(false);
})();
