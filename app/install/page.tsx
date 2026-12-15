import { T } from "@/components/language";
import { InstallButton } from "@/components/install";
import Link from "next/link";
export default function InstallPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <p className="eyebrow">
        <T v={"SkillBridge on your device"} />
      </p>
      <h1 className="heading">
        <T v={"Add SkillBridge to your home screen"} />
      </h1>
      <p>
        <T
          v={
            "Open your dashboard in its own window, with quick access to your roadmap, résumé and job tracker."
          }
        />
      </p>
      <InstallButton />
      <a className="secondary-action" href="/offline-study">
        <T v={"Open offline lessons"} />
      </a>
      <section className="panel space-y-4">
        <h2 className="text-lg font-bold">
          <T v="iPhone or iPad" />
        </h2>
        <p>
          <T
            v={
              "Open this site in Safari, tap Share, then choose Add to Home Screen. Enable Open as Web App if offered and tap Add."
            }
          />
        </p>
        <h2 className="text-lg font-bold">Android</h2>
        <p>
          <T
            v={"In Chrome, open the three-dot menu, choose Add to Home screen or Install app, and confirm."}
          />
        </p>
        <h2 className="text-lg font-bold">
          <T v={"Computer"} />
        </h2>
        <p>
          <T v={"In Chrome or Edge, select the install icon in the address bar if available."} />
        </p>
      </section>
      <p className="hint">
        <T
          v={
            "An internet connection is required to open the workspace. Guest data can be separate in an installed app. Sign in and import your guest work in the original browser first if you want to sync it."
          }
        />
      </p>
      <Link className="secondary-action" href="/login">
        <T v={"Manage account"} />
      </Link>
    </div>
  );
}
