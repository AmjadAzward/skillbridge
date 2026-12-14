<div align="center">

![SkillBridge — Explore skill gaps and plan your next project](docs/banner.svg)

[![Live demo](https://img.shields.io/badge/Live_demo-7037D9?style=for-the-badge&logo=vercel&logoColor=white)](https://skillbridge-amjad.vercel.app)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-242043?style=for-the-badge&logo=nextdotjs)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-0369A1?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F766E?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[Open dashboard](https://skillbridge-amjad.vercel.app/dashboard) · [Run locally](#run-locally) · [Deploy](#deploy)

</div>

SkillBridge is a career planning prototype. Explore a sample developer’s progress, review missing skills and find projects to practice them.

[![Dashboard with a skill score, monthly activity chart and résumé summary](docs/dashboard.png)](https://skillbridge-amjad.vercel.app/dashboard)

## Try the demo

1. Open the [résumé analyzer](https://skillbridge-amjad.vercel.app/analyzer) and choose **Run sample analysis**. The demo shows a sample report without reading or uploading a file.
2. Explore the [learning roadmap](https://skillbridge-amjad.vercel.app/roadmap) and [project market](https://skillbridge-amjad.vercel.app/projects).
3. View the [sample portfolio](https://skillbridge-amjad.vercel.app/portfolio).

Use **Collapse menu** to keep just the icons visible. On small screens, **Expand menu** shows their labels. Use **Find a page** to search by name.

[Market Trends](https://skillbridge-amjad.vercel.app/trends) and [Mentors](https://skillbridge-amjad.vercel.app/mentors) use fictional examples. The demo requires no account. Your roadmap progress, portfolio edits and [theme](https://skillbridge-amjad.vercel.app/settings) stay in this browser.

## Run locally

Use Node.js 24 and npm. No API keys or database setup are required.

```bash
git clone https://github.com/AmjadAzward/skillbridge.git
cd skillbridge
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To check the production version, stop the development server and run `npm run lint`, `npm run build` and `npm start`.

## Deploy

Import the repository into Vercel and use the default Next.js settings. The connected project deploys pushes to `main` automatically.
