import { T } from "@/components/language";
import Link from "next/link";
export const metadata = { title: "Privacy | SkillBridge" };
export default function Privacy() {
  return (
    <article className="panel mx-auto max-w-3xl space-y-4 leading-relaxed [&_h2]:font-bold">
      <h1 className="heading">
        <T v={"Privacy"} />
      </h1>
      <h2>
        <T v={"On this device"} />
      </h2>
      <p>
        <T
          v={
            "Guest plans, profile details, challenge dates, quizzes, applications, portfolio and résumé drafts stay in browser storage until cleared. Use"
          }
        />{" "}
        <Link className="underline" href="/settings">
          <T v={"Settings"} />
        </Link>{" "}
        <T
          v={
            "to clear guest work. Theme and language preferences can be removed through browser site settings. Other people using the same browser profile may see guest work."
          }
        />
      </p>
      <h2>
        <T v={"When you sign in"} />
      </h2>
      <p>
        <T
          v={
            "SkillBridge stores your email, password hash for password accounts, session records and synced workspace in Neon Postgres. A session cookie keeps you signed in. Importing guest work copies it to the account. Sign out on shared devices. Account deletion removes the account, synced work and hosted portfolio from the active database. Clear local copies separately."
          }
        />
      </p>
      <p>
        <T
          v={
            "Google sign-in uses Google Identity Services. A matching Gmail or Google Workspace account can confirm ownership for password recovery. When email links are enabled, Resend processes the destination and message. SkillBridge stores a hash of each single-use link, which expires after 20 minutes."
          }
        />
      </p>
      <p>
        <T
          v={
            "The designated administrator can view account addresses, sign-in methods, registration dates, session status and feedback, and end sessions. The dashboard omits private workspace content."
          }
        />
      </p>
      <p>
        <T
          v={
            "Offline lessons cache public exercises and hints. Bookmarks stay on this device. Your cover letter, selected days and solved challenge numbers follow your workspace storage choice. Practice code runs in the browser. Save downloaded certificates privately."
          }
        />
      </p>
      <h2>
        <T v={"Documents and sharing"} />
      </h2>
      <p>
        <T
          v={
            "PDF extraction and résumé checks run in your browser. The optional local coach downloads model files from an external host. Text saved in a signed-in workspace syncs to the server. Publishing creates a snapshot of portfolio fields, including contact details you enter. Anyone with the link can read and copy it. Unpublishing disables the link but cannot recall copies."
          }
        />
      </p>
      <p>
        <T
          v={
            "Calendar downloads include company names, job titles and reminder dates. Importing one shares those details with your chosen calendar provider. Remove imported events separately."
          }
        />
      </p>
      <h2>
        <T v={"Hosting and feedback"} />
      </h2>
      <p>
        <T
          v={
            "Vercel serves the site and processes request information such as IP addresses. Hashed identifiers help limit repeated requests in ten-minute windows. Linked job and learning sites have their own privacy practices."
          }
        />
      </p>
      <p>
        <T
          v={
            "Feedback is stored privately with a category, message, reference and timestamp until manually removed. It has no account link and survives account deletion. Keep your reference to request removal via"
          }
        />{" "}
        <Link className="underline" href="/feedback">
          <T v={"Feedback"} />
        </Link>
        <T v={". Do not include sensitive data."} />
      </p>
    </article>
  );
}
