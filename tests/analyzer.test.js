const test = require('node:test');
const assert = require('node:assert/strict');
const Analyzer = require('../analyzer.js');

test('tokenize removes stopwords and short tokens while keeping tech terms', () => {
  const tokens = Analyzer.tokenize('We are looking for a Senior React and Node.js Engineer with 5 years of experience.');
  assert.ok(tokens.includes('react'));
  assert.ok(tokens.includes('node.js'));
  assert.ok(tokens.includes('engineer'));
  assert.ok(!tokens.includes('and'));
  assert.ok(!tokens.includes('5'));
});

test('extractKeywords captures multi-word skills and ranks them', () => {
  const jd = 'Must know machine learning, REST API design, and CI/CD pipelines.';
  const keywords = Analyzer.extractKeywords(jd);
  assert.ok(keywords.includes('machine learning'));
  assert.ok(keywords.includes('rest api'));
  assert.ok(keywords.includes('ci/cd'));
});

test('cosineSimilarity returns 1 for identical token arrays and 0 for disjoint ones', () => {
  assert.equal(Analyzer.cosineSimilarity(['react', 'typescript'], ['react', 'typescript']).toFixed(5), '1.00000');
  assert.equal(Analyzer.cosineSimilarity(['react'], ['python']), 0);
  assert.equal(Analyzer.cosineSimilarity([], ['python']), 0);
});

test('normalizeWeights normalizes custom weights to sum to 1', () => {
  const norm = Analyzer.normalizeWeights({ keyword: 80, context: 20, ats: 0, impact: 0 });
  assert.equal(norm.keyword, 0.8);
  assert.equal(norm.context, 0.2);
  assert.equal(norm.ats, 0);
  assert.equal(norm.impact, 0);
  assert.deepEqual(norm.pct, { keyword: 80, context: 20, ats: 0, impact: 0 });
});

test('normalizeWeights falls back to defaults when all weights are zero', () => {
  const norm = Analyzer.normalizeWeights({ keyword: 0, context: 0, ats: 0, impact: 0 });
  assert.equal(norm.keyword, 0.5);
  assert.equal(norm.context, 0.25);
  assert.equal(norm.ats, 0.15);
  assert.equal(norm.impact, 0.1);
});

test('analyzeMatch scores strong matching resume higher than unrelated resume', () => {
  const jd = 'Seeking Frontend Engineer with React, TypeScript, GraphQL, Jest, and CI/CD experience.';
  const strongResume = `
    alex@example.com
    SUMMARY
    Senior Frontend Engineer
    EXPERIENCE
    - Architected React and TypeScript apps, improving speed by 40%.
    - Built GraphQL integrations and Jest test suites, shipped 10+ releases via CI/CD.
    - Led 4 engineers and mentored interns.
    SKILLS
    React, TypeScript, GraphQL, Jest, CI/CD
  `;
  const weakResume = 'Chef with 5 years of pastry baking and kitchen management experience.';

  const strongResult = Analyzer.analyzeMatch(strongResume, jd);
  const weakResult = Analyzer.analyzeMatch(weakResume, jd);

  assert.ok(strongResult.overall > weakResult.overall);
  assert.ok(strongResult.matched.includes('react'));
  assert.ok(strongResult.matched.includes('typescript'));
  assert.ok(weakResult.missing.includes('react'));
});

test('analyzeMatch respects custom weights', () => {
  const jd = 'Python SQL Tableau';
  const resume = 'Python SQL Tableau';
  const keywordHeavy = Analyzer.analyzeMatch(resume, jd, { keyword: 100, context: 0, ats: 0, impact: 0 });
  const atsHeavy = Analyzer.analyzeMatch(resume, jd, { keyword: 0, context: 0, ats: 100, impact: 0 });

  assert.equal(keywordHeavy.overall, 100);
  assert.equal(atsHeavy.overall, 0);
});
