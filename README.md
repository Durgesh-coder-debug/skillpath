# SkillPath: Career and Skilling Guide

A Smart India Hackathon project (theme: Education / Skilling).

## Problem
Many learners, especially in tier-2/3 cities and rural areas, lack personalised
career guidance and do not know which skills to learn, in what order, or where to
learn them for free.

## Solution
SkillPath is a lightweight web app that:
1. Asks five short interest questions.
2. Ranks the best-fit career tracks for the learner.
3. Shows a staged skill roadmap (foundation, core, job-ready).
4. Links to free courses on NPTEL, SWAYAM, Skill India, DIKSHA and similar platforms.

## Tech stack
React 18, Vite 5, plain CSS. No backend, so it deploys as a static site anywhere.

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Roadmap ideas
- Regional language support (Hindi, Tamil, Bengali and more)
- Low-bandwidth/offline mode (PWA)
- Resume builder and mock interview module
- Integration with NCS and Skill India job listings
