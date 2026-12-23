# AI Resume Analyzer

A web app that reviews your resume against a job description and suggests how to improve it.

## Features

- Upload a resume as PDF, DOCX or TXT
- Overall score and estimated ATS score
- Matched and missing keywords
- Strengths, improvements and rewritten lines
- Past reports saved in your browser (last 20)

## Tech Stack

- React and Vite
- Tailwind CSS
- PDF.js and Mammoth for reading files
- Puter.js with Claude Sonnet 5.5 for analysis

## Getting Started

    git clone https://github.com/YOUR_USERNAME/my-resume-analyzer.git
    cd my-resume-analyzer
    pnpm install
    pnpm dev

Open http://localhost:5173. You'll be asked to sign in to Puter on your first analysis.

## How It Works

1. Text is extracted from the file in the browser.
2. The text and job description are sent to the AI through Puter.js.
3. The AI returns JSON, which is displayed as a report.

## Note

Resume text is sent to Puter and the AI provider. Scores are AI estimates, not results from a real ATS.

## Credits

Inspired by [ai-resume-analyzer](https://github.com/adrianhajdin/ai-resume-analyzer) by JavaScript Mastery.
