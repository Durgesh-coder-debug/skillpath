# SkillPath: Career and Skilling Guide

A free web app that matches learners to career paths and gives them a step-by-step skill roadmap with free courses. Built for **Smart India Hackathon** (theme: Education / Skilling).

**Live demo:** https://skillpath-durgesh.netlify.app/
**Backup link:** https://skillpath-nu-ten.vercel.app/

## The Problem
Learners in tier-2 and tier-3 cities and rural areas often lack personalised career guidance. They do not know which skills employers need, in what order to learn them, or where to learn them for free. Many also never hear about government training and apprenticeship schemes.

## Our Solution
SkillPath asks five short questions about a learner's interests and matches them with the best-fit career tracks. For each match it shows a staged skill roadmap, job roles, hiring sectors and links to free courses and government programs.

## Features
- 5-question interest quiz with ranked top 3 career matches
- 9 career tracks, including technology, data, design, finance, healthcare, teaching, media, cybersecurity and skilled trades
- 8-month roadmap for each track (foundation, core, job-ready)
- 27 free or low-cost course links (NPTEL, SWAYAM, Skill India, Kaggle and more)
- Job roles, hiring sectors and demand level for each career
- Searchable page to browse all careers
- Government schemes section (PMKVY, NCS, NAPS, Skill India Digital Hub and more)
- Print or save your results as a PDF
- Works on mobile, with no login and no data collection

## Tech Stack
- React 18
- Vite 5
- Plain CSS
- Hosted on Netlify and Vercel

## Run Locally
```bash
git clone https://github.com/Durgesh-coder-debug/skillpath.git
cd skillpath
npm install
npm run dev
```

Build for production:
```bash
npm run build
npm run preview
```

## Project Structure
```
src/
  App.jsx      # Pages and components
  data.js      # Quiz questions, careers, schemes, FAQs
  styles.css   # Styling
```

## Future Scope
- Hindi and other regional language support
- Offline mode for low-bandwidth areas
- Resume builder and mock interview practice
- Live job and apprenticeship listings from government portals

## Note
Salary ranges and demand levels are rough estimates for guidance only. Course links point to official platforms; availability may change.

## Author
Durgesh
GitHub: [@Durgesh-coder-debug](https://github.com/Durgesh-coder-debug)
