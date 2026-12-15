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

[Guided setup](https://skillbridge-amjad.vercel.app/profile) saves a private display name, avatar colour, goal, role, skills and weekly hours. The dashboard offers daily challenges and tracks consecutive days. Choose English, Sinhala or Tamil on the home page, in Settings or in the footer. Offline lessons share the same preference. Switching languages preserves saved work and translates interface labels, forms, practice material and new letter templates. Some bundled learning text is machine-translated. External job listings, technical names and user-entered text retain their original wording. The optional coach requests the selected language, but model output can vary.

## Build a plan

1. [Choose a role](https://skillbridge-amjad.vercel.app/analyzer). Read a text PDF up to 5 MB and 12 pages, paste a résumé excerpt or pick skills manually. Review suggested keywords before saving.
2. [Open your roadmap](https://skillbridge-amjad.vercel.app/roadmap). Follow a guide, practice the exercise and record your result. Exercise times are estimates.
3. [Find remote jobs](https://skillbridge-amjad.vercel.app/trends). The match percentage is the share of recognized posting skills marked known or practiced. SkillBridge ranks [Remotive](https://remotive.com/) listings by skills you know or have practiced. Listings are delayed by at least 24 hours and refresh every seven hours. Use three dashes on their own line to compare pasted descriptions.
4. [Practice interviews](https://skillbridge-amjad.vercel.app/mentors) and review your answers. The optional AI coach uses [Qwen 2.5](https://huggingface.co/onnx-community/Qwen2.5-0.5B-Instruct) locally for résumé and interview feedback. The first download is about 790 MB. It needs a modern browser with sufficient memory. Check generated suggestions for mistakes. Keyword matching works independently.
5. [Build a portfolio](https://skillbridge-amjad.vercel.app/portfolio). Import your evidence, review the fields and print a PDF. Signed-in users can publish a snapshot and revoke its public link.

## Career tools

| Tool | What you can do |
| --- | --- |
| [Résumé builder](https://skillbridge-amjad.vercel.app/resume) | Choose Classic, Editorial or Technical. Check headings and job keywords, then export a PDF. Review the percentage of recognized job skills matched and example lines containing English action verbs. This checklist cannot predict hiring outcomes. |
| [Application tracker](https://skillbridge-amjad.vercel.app/applications) | Save jobs from the feed or add your own. Track up to 100 jobs, add notes and filter follow-ups due today or earlier. The dashboard shows overdue and upcoming reminders for seven days. Application deadlines apply to saved jobs. Download the calendar file and import it into a private calendar for alerts outside the app. It includes job titles and companies. Check that your calendar honors imported alerts. Replacing or deleting a job does not update an imported copy. |
| [Skill quizzes](https://skillbridge-amjad.vercel.app/quiz) | Try five questions per role, check explanations and revisit missed topics. |
| [Progress](https://skillbridge-amjad.vercel.app/progress) | Review six weeks of dated exercise completions, your last 100 completed quizzes and current application stages. |
| [Cover letters](https://skillbridge-amjad.vercel.app/letter) | Turn an application, relevant skills and your own example into an editable draft. Copy or print it. |
| [Coding challenges](https://skillbridge-amjad.vercel.app/code) | Practice six JavaScript exercises with automatic tests in an isolated QuickJS worker. Only completion is saved. |
| [Weekly timetable](https://skillbridge-amjad.vercel.app/timetable) | Distribute unfinished exercises across your chosen weekdays and weekly hours. |
| [Certificates](https://skillbridge-amjad.vercel.app/certificates) | Download a personal practice PDF after scoring at least 4/5 on a role quiz. SkillBridge does not accredit qualifications. |
| [Offline lessons](https://skillbridge-amjad.vercel.app/offline-study) | Open while connected and wait for the saved confirmation. Reopen exercises, hints and browser bookmarks offline. |
| [Install app](https://skillbridge-amjad.vercel.app/install) | Add the planner to your home screen. Opening the workspace requires an internet connection. The offline screen links to cached lessons. |

## Accounts and privacy

Guests save work in this browser. [Create an account](https://skillbridge-amjad.vercel.app/login) to sync a private plan, résumé, application tracker, quiz history, notes and portfolio across devices. Use **Import guest workspace** to replace your cloud workspace with the guest copy. Reload on other devices to see changes. Choose **Verify email** after signing in or [reset a password](https://skillbridge-amjad.vercel.app/recover) with a matching Gmail or Google Workspace account. These actions leave Google and password accounts separate. Other addresses require the email delivery configuration below. Resetting ends active password-account sessions.

The app processes PDFs, pasted text and interview answers locally. The AI download contacts Hugging Face. Only portfolio fields are published when you explicitly share a snapshot. Résumé drafts, tracker notes and scores remain private. Public pages stay unchanged until you republish or revoke the link. Delete the account from **My account** and guest data from **Settings**.

## Run locally

Use Node.js 24 and npm. Guest mode works without a database.

```bash
git clone https://github.com/AmjadAzward/skillbridge.git
cd skillbridge
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm test` to check planning, assessment content, activity dates and workspace validation. To check the production version, stop the development server and run `npm run lint`, `npm run build` and `npm start`.

## Feedback and privacy

Read the [privacy notice](https://skillbridge-amjad.vercel.app/privacy). [Feedback](https://skillbridge-amjad.vercel.app/feedback) requires the database. Owners can review submissions in the private Neon SQL console with `SELECT id, created_at, category, message FROM skillbridge.feedback ORDER BY created_at DESC LIMIT 50`. There is no public inbox.

## Administration and recovery

Run the database migration on upgrades as well as new installations. Set the server-only variable `ADMIN_GOOGLE_EMAIL` to the designated Gmail or Google Workspace account. Redeploy and sign in again with Google to access the [admin dashboard](https://skillbridge-amjad.vercel.app/admin). The dashboard shows account metadata and feedback, lets the administrator end member sessions and resolve or reopen feedback. An unset variable keeps access locked.

Optional email links require server-only `RESEND_API_KEY` and `EMAIL_FROM` with a verified sender. Links use the deployed SkillBridge origin, expire after 20 minutes and work once. Configure the destination in the account route before deploying under a different domain. Keep credentials out of Git.

## Deploy

Use the default Next.js settings. The build copies the browser workers and WebAssembly runtime into `public/runtime/`.

- For accounts, set the server-only `DATABASE_URL` to a Neon Postgres connection string. Run `node --env-file=.env.local scripts/database.mjs` with that URL in the ignored file to initialize the private schema. Use separate databases for development and production.
- For optional Google login, create a Google Identity Services web client and authorize the JavaScript origin `https://skillbridge-amjad.vercel.app` in [Google Cloud](https://console.cloud.google.com/auth/clients). Set `NEXT_PUBLIC_GOOGLE_CLIENT_ID` and rebuild. Google and email credentials create separate identities. Never put a client secret in a public variable.
- Deploy to Vercel over HTTPS. The connected production project deploys pushes to `main`. Local database testing uses HTTP on localhost.
