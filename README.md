<div align="center">

![SkillBridge — Explore skill gaps and plan your next project](docs/banner.svg)

[![Live demo](https://img.shields.io/badge/Live_site-7037D9?style=for-the-badge&logo=vercel&logoColor=white)](https://skillbridge-amjad.vercel.app)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-242043?style=for-the-badge&logo=nextdotjs)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-0369A1?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F766E?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[Open dashboard](https://skillbridge-amjad.vercel.app/dashboard) · [Run locally](#run-locally) · [Deploy](#deploy)

</div>

SkillBridge turns a target role, a list of skills and a weekly time budget into a personal practice plan.

[![Example dashboard showing completed exercises, remaining practice time and the next task](docs/dashboard.png)](https://skillbridge-amjad.vercel.app/dashboard)

## Build a plan

1. [Choose a role](https://skillbridge-amjad.vercel.app/analyzer). Pick your skills manually or paste résumé and job excerpts. Review the keyword matches before saving.
2. [Open your roadmap](https://skillbridge-amjad.vercel.app/roadmap). Expand **How to start**, complete an exercise and save a note or project link.
3. [Build your portfolio](https://skillbridge-amjad.vercel.app/portfolio). Choose **Edit portfolio**, import your work and use **Print / Save PDF**.

[Compare job descriptions](https://skillbridge-amjad.vercel.app/trends) by separating them with a line containing `---`. Browse [practice projects](https://skillbridge-amjad.vercel.app/projects) or rehearse [interview questions](https://skillbridge-amjad.vercel.app/mentors).

The analyzer uses a fixed skill catalog. It can miss keywords and cannot verify proficiency. Time estimates cover the exercises only.

## Your data

No account is required. Pasted text is processed in the browser and excluded from saved plans. Plans, notes and portfolio details stay in local storage on this browser profile. Save a PDF before clearing storage or switching devices. [Settings](https://skillbridge-amjad.vercel.app/settings) includes a delete option.

## Run locally

Use Node.js 24 and npm. No API keys or database setup are required.

```bash
git clone https://github.com/AmjadAzward/skillbridge.git
cd skillbridge
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `node --test tests/*.test.mjs` to check matching and scheduling. To check the production version, stop the development server and run `npm run lint`, `npm run build` and `npm start`.

## Deploy

Import the repository into Vercel and use the default Next.js settings. The connected project deploys pushes to `main` automatically.
