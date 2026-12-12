# Shadow Bureau · Nikunj Miglani's portfolio

My portfolio, styled as a classified case file: a terminal you can type commands into, a dossier
sidebar, and live stats pulled from GitHub and LeetCode.

**Live:** https://nikunjmiglani.dev

## What's inside

- **Sections:** profile, skills, projects ("missions"), experience, certifications and links.
- **Terminal:** navigate by typing, e.g. `profile`, `skills`, `projects`, `experience`, `certs`,
  `links` (plus a few aliases).
- **Live data:** recent public repos from the GitHub API, and solved-problem counts from LeetCode
  through a small serverless function (`api/leetcode.js`) that works around LeetCode's CORS rules.
- **Effects:** CRT scanlines, glitch reveals and a live clock, in plain CSS.

## Structure

```
api/leetcode.js           Vercel function: proxies LeetCode's GraphQL stats query
src/data/portfolio.js     All the content: profile, skills, projects, experience, certs
src/components/Layout/    Top bar, sidebar, main view, terminal
src/components/Sections/  One component per section
src/utils/                Terminal command engine, GitHub/LeetCode fetchers
```

## Run it locally

```bash
npm install
npm start
```

`npm start` serves the site without the `/api` function; `vercel dev` runs both.

Built with React and Three.js, deployed on Vercel.
