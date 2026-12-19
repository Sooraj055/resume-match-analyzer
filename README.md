# Resume Match Analyzer

A fast, privacy-first, 100% client-side **Resume Match Analyzer** that compares your resume against any job description and gives you an ATS readiness score, matched/missing keywords, and actionable recommendations.

**Live Demo:** https://sooraj055.github.io/resume-match-analyzer/

## Features

- **100% Client-Side & Private:** Runs entirely in your browser — your resume and job descriptions are never uploaded to any server.
- **PDF, TXT & Markdown Upload:** Upload `.pdf` resumes (parsed client-side via PDF.js) as well as `.txt` and `.md` files, or paste text directly.
- **Customizable Scoring Weights:** Tune how much Keyword Coverage, Contextual Relevance, ATS Readiness, and Action Verbs & Impact contribute to your overall score.
- **Matched vs. Missing Keywords:** Clearly highlights what is already covered and what is missing.
- **1-Click Sample Presets:** Test immediately with built-in Frontend Engineer, Data Analyst, and Product Manager examples.
- **Markdown Report Export:** Download your analysis as `resume-match-report.md`.
- **Dark & Light Themes:** Persisted locally via `localStorage`.

## Quick Start

Because this project uses zero build tools, you can run it directly:

```bash
git clone https://github.com/Sooraj055/resume-match-analyzer.git
cd resume-match-analyzer
```

Open `index.html` in any modern browser, or serve it locally:

```bash
# Using Python
python -m http.server 8000

# Or using Node.js
npx serve .
```

Then visit `http://localhost:8000`.

## Running Tests

Unit tests use Node.js's built-in test runner (Node 20+):

```bash
node --test
```

## Project Structure

```text
resume-match-analyzer/
├── .github/workflows/ci.yml  # GitHub Actions test workflow
├── tests/analyzer.test.js    # Unit tests for scoring & keyword extraction
├── analyzer.js               # Core matching, similarity & ATS scoring engine
├── index.html                # Semantic UI layout
├── styles.css                # Responsive dark/light theme & gauge styling
├── app.js                    # UI state, PDF.js parsing & Markdown export
├── LICENSE                   # MIT License
└── README.md                 # Documentation
```

## Contributing

Contributions, bug reports, and feature ideas are welcome! Feel free to open an issue or submit a pull request.

## License

Licensed under the [MIT License](LICENSE).
