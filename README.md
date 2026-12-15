<div align="center">

![SkillBridge — Explore skill gaps and plan your next project](docs/banner.svg)

[![Live site](https://img.shields.io/badge/Live_site-7037D9?style=for-the-badge&logo=vercel&logoColor=white)](https://skillbridge-amjad.vercel.app/)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-242043?style=for-the-badge&logo=nextdotjs)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-0369A1?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-0F766E?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

**English · සිංහල · தமிழ்**

[Try SkillBridge](https://skillbridge-amjad.vercel.app/profile) · [Career tools](#career-tools) · [Run locally](#run-locally) · [Project structure](#project-structure) · [Deploy](#deploy)

</div>

SkillBridge turns a target job and the hours you have each week into a practice plan. Compare your skills with a vacancy, work through exercises, and use what you build in a portfolio, résumé or cover letter.

## Dashboard preview

[![Sample frontend developer dashboard showing a daily challenge, two completed exercises and the next TypeScript task](docs/dashboard.png)](https://skillbridge-amjad.vercel.app/dashboard)

## Try it as a guest

1. **Choose a goal.** In [guided setup](https://skillbridge-amjad.vercel.app/profile), pick a role, set your weekly hours and select skills you already know. For example, choose **Frontend developer**, **5 hours**, **HTML** and **CSS**.
2. **Find the gaps.** In the [analyzer](https://skillbridge-amjad.vercel.app/analyzer), paste a job description and add a résumé excerpt or a text-based PDF of up to 5 MB and 12 pages. Review the suggested skills before saving.
3. **Plan your week.** Pick study days in the [timetable](https://skillbridge-amjad.vercel.app/timetable). Open an exercise on the [roadmap](https://skillbridge-amjad.vercel.app/roadmap), record what you built and mark it complete. The timetable adjusts as you finish.
4. **Show your work.** Import your notes into a [portfolio](https://skillbridge-amjad.vercel.app/portfolio). Review the fields before printing a PDF or signing in to publish a shareable snapshot.

## Career tools

| Goal | What to try |
| --- | --- |
| Build a habit | Complete a [daily challenge](https://skillbridge-amjad.vercel.app/dashboard), track your streak and review six weeks of activity in [Progress](https://skillbridge-amjad.vercel.app/progress). |
| Practice a skill | Choose a [project brief](https://skillbridge-amjad.vercel.app/projects) or run six [JavaScript challenges](https://skillbridge-amjad.vercel.app/code) with automatic tests in an isolated QuickJS browser worker. |
| Check your knowledge | Take a five-question [role quiz](https://skillbridge-amjad.vercel.app/quiz). A score of 4/5 or higher unlocks a [PDF certificate](https://skillbridge-amjad.vercel.app/certificates) documenting personal practice. It carries no formal accreditation. |
| Find vacancies | Browse [remote jobs](https://skillbridge-amjad.vercel.app/trends) from [Remotive](https://remotive.com/) or compare pasted descriptions separated by `---` on its own line. |
| Prepare documents | Choose Classic, Editorial or Technical in the [résumé builder](https://skillbridge-amjad.vercel.app/resume). Check headings and keywords, then draft a [cover letter](https://skillbridge-amjad.vercel.app/letter) using your own examples. |
| Rehearse an interview | Answer [practice questions](https://skillbridge-amjad.vercel.app/mentors) about your projects and review your reasoning. |
| Track applications | Save up to 100 jobs in the [tracker](https://skillbridge-amjad.vercel.app/applications). Add deadlines and follow-ups to see overdue items and the next seven days on your dashboard. |

**How matching works.** If a listing contains four recognized skills and you have marked three as known or practiced, the job match is 75%. The résumé checker compares the text of your draft with the posting. Both depend on recognized keywords and cannot predict hiring decisions. Remotive listings are delayed by at least 24 hours. Check the original posting before applying.

**Calendar reminders.** Download the calendar file and import it into a private calendar that supports alerts. It includes company names, job titles and dates. Changes in SkillBridge do not update events already imported.

**Optional AI coaching.** Résumé and interview feedback can run in your browser using [Qwen 2.5](https://huggingface.co/onnx-community/Qwen2.5-0.5B-Instruct). The first download is about 790 MB. The keyword checks and practice exercises work without it.

## Languages and offline use

Choose **English**, **සිංහල** or **தமிழ்** on the home page, in [Settings](https://skillbridge-amjad.vercel.app/settings) or in the footer. Switching languages preserves saved work. New cover letters use the selected language. Existing drafts, external job listings and technical names retain their original wording. Some learning material uses machine translation, and AI responses may vary.

To study without a connection, open [Offline lessons](https://skillbridge-amjad.vercel.app/offline-study) while online and wait for the saved confirmation. Exercises, hints and bookmarks remain available in that browser. The full workspace requires a connection. You can also [install SkillBridge](https://skillbridge-amjad.vercel.app/install) on your home screen.

## Accounts and privacy

| Mode | Where your work goes |
| --- | --- |
| Guest | Work stays in the current browser. Clearing site data removes it. Anyone using that browser profile may see it. |
| [Email and password or Google](https://skillbridge-amjad.vercel.app/login) | Your private workspace syncs across devices. Google and password sign-ins have separate workspaces, even with the same email address. |
| Published portfolio | Anyone with the link can read the published fields, including contact details. Later edits stay private until you republish. Revoking the link cannot remove copies others saved. |

> [!IMPORTANT]
> **Import guest workspace** replaces the signed-in workspace with this browser’s guest data. It keeps the local copy. Save anything you want to keep from the cloud account first.

For password accounts, use **Verify email** or [reset your password](https://skillbridge-amjad.vercel.app/recover) with a matching Gmail or Google Workspace account. Other addresses require email delivery to be configured. A password reset ends existing sessions for that password account.

Read the [privacy notice](https://skillbridge-amjad.vercel.app/privacy) or [send feedback](https://skillbridge-amjad.vercel.app/feedback). Feedback is stored separately from accounts. Keep your submission reference and leave out personal details.

## Run locally

Use Node.js 24 and npm. Guest mode works without a database or API keys.

```bash
git clone https://github.com/AmjadAzward/skillbridge.git
cd skillbridge
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) or the address printed by Next.js. The development and build scripts prepare browser workers, icons and WebAssembly files in `public/runtime/`.

To test the production build and offline behavior, stop the development server and run the following commands.

```bash
npm run lint
npm test
npm run build
npm start
```

## Project structure

| Path | Purpose |
| --- | --- |
| [app/](app/) | Next.js pages, navigation layout and web app manifest |
| [app/api/account/](app/api/account/) | Authentication, workspace sync, portfolio sharing, feedback and admin access |
| [app/api/jobs/](app/api/jobs/) | Cached Remotive listings and skill detection |
| [components/](components/) | Shared interface, language controls, account state and browser tools |
| [lib/](lib/) | Career paths, quizzes, scheduling, translations and workspace validation |
| [public/sw.js](public/sw.js) and [app/offline-study/](app/offline-study/) | Offline fallback and public lesson reader |
| [scripts/](scripts/) | Runtime assets and database initialization |
| [tests/](tests/) | Automated checks for planning, scoring, translations, reminders and stored data |

## Deploy

Import the repository into Vercel using the Next.js defaults. The hosted project deploys pushes to `main`. Enable only the integrations your deployment needs.

| Environment variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Server-only Neon Postgres connection for accounts, sync, sharing and feedback |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | Public Google web client ID for Google sign-in and matching-account recovery |
| `RESEND_API_KEY` and `EMAIL_FROM` | Server-only Resend credentials and verified sender for single-use email links |
| `ADMIN_GOOGLE_EMAIL` | Server-only address of the designated Gmail or Google Workspace administrator |

1. **Initialize storage.** Put the target database URL in an untracked `.env.local` file. Run `node --env-file=.env.local scripts/database.mjs` for each new database and on schema upgrades. Use separate development and production databases.
2. **Configure sign-in.** In [Google Cloud](https://console.cloud.google.com/auth/clients), authorize the exact JavaScript origin for each environment, including scheme and port. Only the public client ID belongs in the browser bundle.
3. **Check the domain.** If deploying under a different domain, update the recovery link in [the account route](app/api/account/route.ts) and the site URLs in [layout.tsx](app/layout.tsx), [robots.ts](app/robots.ts) and [sitemap.ts](app/sitemap.ts). Email links expire after 20 minutes.
4. **Redeploy and verify.** Test sign-in, sync and offline lessons over HTTPS. To use the [admin dashboard](https://skillbridge-amjad.vercel.app/admin), sign in again with the designated Google account. Leaving `ADMIN_GOOGLE_EMAIL` unset keeps the dashboard locked.
