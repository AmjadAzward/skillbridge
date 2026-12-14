"use client";
import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import Link from "next/link";
import { useAccount, request } from "@/components/account";
import { useHasMounted } from "@/lib/hooks";
const client = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
type Google = {
  initialize: (o: { client_id: string; callback: (response: { credential: string }) => void }) => void;
  renderButton: (el: HTMLElement, o: object) => void;
};
export default function Recover() {
  return useHasMounted() ? <Form /> : null;
}
function Form() {
  const { account, enabled, mailReady } = useAccount();
  const [fragment] = useState(() => new URLSearchParams(location.hash.slice(1)));
  const verify = fragment.has("verify");
  const token = fragment.get(verify ? "verify" : "reset");
  const [email, set] = useState(account?.provider === "email" ? account.email : "");
  const [credential, proof] = useState("");
  const [message, show] = useState("");
  const [busy, wait] = useState(false);
  const [done, finish] = useState(false);
  const [loaded, load] = useState(false);
  const target = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (token) history.replaceState(null, "", location.pathname);
    if (client && loaded && target.current && !token) {
      const g = (window as unknown as { google: { accounts: { id: Google } } }).google.accounts.id;
      g.initialize({
        client_id: client,
        callback: (r) => {
          proof(r.credential);
          show("Google account selected. Confirm below to continue.");
        },
      });
      g.renderButton(target.current, { theme: "outline", size: "large" });
    }
  }, [loaded, token]);
  async function send(link: boolean, password?: string) {
    wait(true);
    show("");
    try {
      await request(
        link
          ? { action: "emailLink", purpose: verify ? "verify" : "reset", email }
          : {
              action: verify ? "confirmEmail" : "resetPassword",
              email,
              token,
              credential: credential || undefined,
              password,
            },
      );
      if (link)
        show("If there is a matching password account, check your inbox. The link expires in 20 minutes.");
      else {
        finish(true);
        show(
          verify ? "Email verified." : "Password updated. All previous password-account sessions have ended.",
        );
      }
    } catch (e) {
      show(e instanceof Error ? e.message : "Please retry.");
      proof("");
    } finally {
      wait(false);
    }
  }
  return (
    <section className="panel mx-auto max-w-lg space-y-5">
      <h1 className="heading">{verify ? "Verify email" : "Reset password"}</h1>
      {!enabled ? (
        <p>Account service unavailable.</p>
      ) : verify && account?.provider !== "email" ? (
        <p>Sign in to your password account and reopen your verification link.</p>
      ) : (
        !done && (
          <>
            {!token && (
              <>
                <p>
                  Use the same Gmail or Google Workspace address as your password account. This confirms
                  ownership without switching workspaces.
                </p>
                <label className="block">
                  Password account email
                  <input
                    className="field"
                    type="email"
                    required
                    disabled={verify || busy}
                    value={email}
                    onChange={(e) => {
                      set(e.target.value);
                      proof("");
                      show("");
                    }}
                  />
                </label>
                {client && (
                  <>
                    <Script
                      src="https://accounts.google.com/gsi/client"
                      onReady={() => load(true)}
                      onError={() => show("Google could not load. Check your connection.")}
                    />
                    <div ref={target} />
                  </>
                )}
                {mailReady ? (
                  <button className="secondary-action" disabled={busy || !email} onClick={() => send(true)}>
                    Email a secure link
                  </button>
                ) : (
                  <p className="hint">
                    Email links are unavailable. Other email providers cannot use this method. For a
                    Google-only account, use Google sign-in.
                  </p>
                )}
              </>
            )}
            {(credential || token) && (
              <form
                className="space-y-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  const f = new FormData(e.currentTarget);
                  if (!verify && f.get("password") !== f.get("repeat")) {
                    show("Passwords do not match.");
                    return;
                  }
                  send(false, String(f.get("password") ?? ""));
                }}
              >
                {!verify && (
                  <>
                    <label className="block">
                      New password (12–128 characters)
                      <input
                        className="field"
                        name="password"
                        type="password"
                        required
                        autoComplete="new-password"
                        minLength={12}
                        maxLength={128}
                      />
                    </label>
                    <label className="block">
                      Repeat new password
                      <input
                        className="field"
                        name="repeat"
                        type="password"
                        required
                        autoComplete="new-password"
                        minLength={12}
                        maxLength={128}
                      />
                    </label>
                  </>
                )}
                <button className="action" disabled={busy || (!token && !email)}>
                  {verify ? "Confirm email" : "Update password"}
                </button>
              </form>
            )}
          </>
        )
      )}
      <p role="status">{message}</p>
      <a href="/login" className="secondary-action">
        Back to account
      </a>
      {!verify && !done && (
        <Link href="/privacy" className="block hint">
          Privacy
        </Link>
      )}
    </section>
  );
}
