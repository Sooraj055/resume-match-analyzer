# Resume Match Analyzer

A fast, privacy-first, 100% client-side **Resume Match Analyzer** that compares your resume against any job description and gives you an ATS readiness score, matched/missing keywords, and actionable recommendations.

**Live Demo:** https://sooraj055.github.io/resume-match-analyzer/

## Features

- **100% Client-Side & Private:** Runs entirely in your browser — your resume and job descriptions are never uploaded to any server.
- **Weighted Match Scoring (0–100%):**
  - **Keyword & Skill Coverage (50%):** Extracts high-signal unigrams and multi-word technical/domain skills from the job description.
  - **Contextual Relevance (25%):** Computes cosine similarity across resume and job description vocabulary.
  - **ATS Readiness (15%):** Checks contact info, standard section headings, quantified metrics, strong action verbs, and word count.
  - **Action Verbs & Impact (10%):** Evaluates measurable achievements and impact language.
- **Matched vs. Missing Keywords:** Clearly highlights what is already covered and what is missing.
- **1-Click Sample Presets:** Test immediately with built-in Frontend Engineer, Data Analyst, and Product Manager examples.
- **Markdown Report Export:** Download your analysis as `resume-match-report.md`.
- **Dark & Light Themes:** Persisted locally via `localStorage`.

## Quick Start

Because this project uses zero build tools or external runtime dependencies, you can run it directly:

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

## Project Structure

```text
resume-match-analyzer/
├── index.html      # Semantic UI layout
├── styles.css      # Responsive dark/light theme & gauge styling
├── app.js          # Keyword extraction, cosine similarity, ATS checks & export
├── LICENSE         # MIT License
└── README.md       # Documentation
```

## Contributing

Contributions, bug reports, and feature ideas are welcome! Feel free to open an issue or submit a pull request.

## License

Licensed under the [MIT License](LICENSE).
