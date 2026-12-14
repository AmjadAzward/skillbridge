import { NextRequest, NextResponse } from "next/server";
import { randomBytes, createHash, timingSafeEqual, scrypt } from "node:crypto";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { sql } from "@/lib/database";
import { profile, valid } from "@/lib/workspace";

const google = createRemoteJWKSet(new URL("https://www.googleapis.com/oauth2/v3/certs"));
const mailReady = () => Boolean(process.env.EMAIL_FROM && process.env.RESEND_API_KEY);
async function googleProof(credential: unknown) {
  const audience = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  if (!audience || typeof credential !== "string" || credential.length > 12000) return null;
  const verified = await jwtVerify(credential, google, {
    issuer: ["accounts.google.com", "https://accounts.google.com"],
    audience,
    algorithms: ["RS256"],
    requiredClaims: ["exp", "sub", "iat"],
  }).catch(() => null);
  const data = verified?.payload;
  return data?.sub && data.email_verified === true && typeof data.email === "string" ? data : null;
}
function authoritative(data: Record<string, unknown>) {
  return (
    String(data.email).toLowerCase().endsWith("@gmail.com") || (typeof data.hd === "string" && !!data.hd)
  );
}
const secure = process.env.VERCEL === "1";
const cookie = secure ? "__Host-skillbridge" : "skillbridge";
const flags = { httpOnly: true, secure, sameSite: "lax" as const, path: "/" };
const digest = (s: string) => createHash("sha256").update(s).digest("hex");
const random = () => randomBytes(32).toString("hex");
const json = (data: unknown, status = 200) =>
  NextResponse.json(data, { status, headers: { "Cache-Control": "private, no-store" } });
const fail = (error: string, status = 400) => json({ error }, status);
const hash = (password: string, salt: string) =>
  new Promise<Buffer>((resolve, reject) =>
    scrypt(password, salt, 64, { N: 131072, r: 8, p: 1, maxmem: 192 * 1024 * 1024 }, (err, key) =>
      err ? reject(err) : resolve(key),
    ),
  );
const token = (req: NextRequest) => digest(req.cookies.get(cookie)?.value ?? "");
async function session(req: NextRequest) {
  if (!req.cookies.has(cookie)) return null;
  const row = await sql<{
    id: string;
    email: string;
    provider: string;
    verified: string;
    privileged: string;
    workspace: string;
    revision: string;
    public_id: string | null;
  }>(
    "select m.id,m.email,m.workspace,m.revision,m.public_id,split_part(m.identity,':',1) as provider,case when m.verified_at is not null or m.identity like 'google:%' then 'yes' else 'no' end as verified,case when s.privileged then 'yes' else 'no' end as privileged from skillbridge.members m join skillbridge.sessions s on s.member=m.id where s.digest=$1 and s.expires>now()",
    [token(req)],
  );
  if (!row) return null;
  const { privileged, ...account } = row;
  return {
    ...account,
    verified: row.verified === "yes",
    admin:
      privileged === "yes" &&
      row.provider === "google" &&
      row.email.toLowerCase() === process.env.ADMIN_GOOGLE_EMAIL?.trim().toLowerCase(),
    workspace: JSON.parse(row.workspace),
    revision: Number(row.revision),
  };
}
export async function GET(req: NextRequest) {
  try {
    return json({
      mailReady: mailReady(),
      account: await session(req),
      enabled: Boolean(process.env.DATABASE_URL),
    });
  } catch {
    return fail("Could not load your account. Please retry.", 503);
  }
}
async function limited(key: string, max: number) {
  const row = await sql<{ attempts: string }>(
    `with clean as (delete from skillbridge.limits where expires<now() and key<>$1)
 insert into skillbridge.limits as l values($1,1,now()+interval '10 minutes')
 on conflict(key) do update set attempts=case when l.expires<now() then 1 else l.attempts+1 end,
 expires=case when l.expires<now() then now()+interval '10 minutes' else l.expires end returning attempts`,
    [digest(key)],
  );
  return Number(row?.attempts) > max;
}
export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (
    !origin ||
    origin !== (secure ? "https://" : "http://") + req.headers.get("host") ||
    !req.headers.get("content-type")?.startsWith("application/json")
  )
    return fail("Invalid request", 403);
  if (Number(req.headers.get("content-length")) > 1800000) return fail("Data too large", 413);
  try {
    const body = await req.json();
    const { action } = body;
    const ip = req.headers.get("x-vercel-forwarded-for") ?? req.headers.get("x-real-ip") ?? "local";
    if (action === "emailLink") {
      if (!mailReady()) return fail("Email delivery is not configured. Use a matching Google account.", 503);
      const purpose = body.purpose === "verify" ? "verify" : "reset";
      const current = purpose === "verify" ? await session(req) : null;
      if (purpose === "verify" && (!current || current.provider !== "email"))
        return fail("Sign in to your password account first.", 401);
      const email =
        current?.email ??
        String(body.email ?? "")
          .trim()
          .toLowerCase();
      if (!/^[^@\s,;<>]+@[^@\s,;<>]+\.[^@\s,;<>]+$/.test(email) || email.length > 254)
        return fail("Check the email address.");
      if ((await limited("mail-ip:" + ip, 12)) || (await limited("mail:" + email, 3)))
        return fail("Please try again in 10 minutes.", 429);
      const secret = random();
      const row = await sql(
        "with clean as (delete from skillbridge.email_tokens where expires<now() and purpose<>$2) insert into skillbridge.email_tokens(digest,member,purpose,expires) select $1,id,$2,now()+interval '20 minutes' from skillbridge.members where identity=$3 on conflict(member,purpose) do update set digest=excluded.digest,expires=excluded.expires returning member",
        [digest(secret), purpose, "email:" + email],
      );
      if (row) {
        const url = "https://skillbridge-amjad.vercel.app/recover#" + purpose + "=" + secret;
        const title =
          purpose === "verify" ? "Verify your SkillBridge email" : "Reset your SkillBridge password";
        const response = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + process.env.RESEND_API_KEY,
          },
          body: JSON.stringify({
            from: process.env.EMAIL_FROM,
            to: [email],
            subject: title,
            text:
              title +
              " using this single-use link within 20 minutes. If you did not request this, ignore this email.\n\n" +
              url,
          }),
          signal: AbortSignal.timeout(9000),
        });
        if (!response.ok) {
          await sql("delete from skillbridge.email_tokens where digest=$1", [digest(secret)]);
          if (purpose === "verify") return fail("Email delivery failed.", 503);
        }
      }
      return json({ ok: true });
    }
    if (action === "confirmEmail" || action === "resetPassword") {
      const reset = action === "resetPassword";
      if (await limited("proof:" + ip, 15)) return fail("Please try again later.", 429);
      if (
        reset &&
        (typeof body.password !== "string" || body.password.length < 12 || body.password.length > 128)
      )
        return fail("Use a password of 12–128 characters.");
      const current = reset ? null : await session(req);
      if (!reset && (!current || current.provider !== "email"))
        return fail("Open this page while signed in to your password account.", 401);
      let member: string | undefined;
      if (typeof body.credential === "string") {
        const payload = await googleProof(body.credential);
        if (
          !payload ||
          !authoritative(payload) ||
          !payload.iat ||
          Math.abs(Date.now() / 1000 - payload.iat) > 300
        )
          return fail("Choose a matching Gmail or Google Workspace account.", 401);
        const email = String(payload.email).toLowerCase();
        if (
          email !==
          (current?.email ??
            String(body.email ?? "")
              .trim()
              .toLowerCase())
        )
          return fail("The Google address must match your password account.", 403);
        const used = await sql(
          "with cleaned as (delete from skillbridge.used_proofs where expires<now()) insert into skillbridge.used_proofs values($1,now()+interval '1 hour') on conflict do nothing returning digest",
          [digest(body.credential)],
        );
        if (!used) return fail("Sign in with Google again.", 401);
        member = (
          await sql<{ id: string }>("select id from skillbridge.members where identity=$1", [
            "email:" + email,
          ])
        )?.id;
      } else if (typeof body.token === "string" && /^[0-9a-f]{64}$/.test(body.token)) {
        member = (
          await sql<{ member: string }>(
            "delete from skillbridge.email_tokens where digest=$1 and purpose=$2 and expires>now() and ($3::uuid is null or member=$3::uuid) returning member",
            [digest(body.token), reset ? "reset" : "verify", current?.id ?? null],
          )
        )?.member;
      }
      if (!member || (!reset && current?.id !== member))
        return fail("No matching password account or the link expired. Request a new link.", 400);
      if (reset) {
        const salt = random();
        const value = salt + ":" + (await hash(body.password, salt)).toString("hex");
        await sql(
          "with clear_sessions as (delete from skillbridge.sessions where member=$1), clear_tokens as (delete from skillbridge.email_tokens where member=$1) update skillbridge.members set password_hash=$2,verified_at=now() where id=$1",
          [member, value],
        );
      } else await sql("update skillbridge.members set verified_at=now() where id=$1", [member]);
      return json({ ok: true });
    }
    if (action === "feedback") {
      const { message, category } = body;
      if (
        !["Bug", "Idea", "Other"].includes(category) ||
        typeof message !== "string" ||
        message.trim().length < 10 ||
        message.length > 1500
      )
        return fail("Choose a category and enter 10–1500 characters.");
      if (!process.env.DATABASE_URL) return fail("Feedback requires the hosted site.", 503);

      if (await limited("feedback:" + ip, 5)) return fail("Please try again in 10 minutes.", 429);
      const row = await sql<{ id: string }>(
        "insert into skillbridge.feedback(category,message) values ($1,$2) returning id",
        [category, message.trim()],
      );
      return row ? json({ id: row.id }) : fail("Please try again.", 503);
    }
    if (action === "logout") {
      await sql("delete from skillbridge.sessions where digest=$1 or expires<now()", [token(req)]);
      const res = json({ ok: true });
      res.cookies.set(cookie, "", { ...flags, maxAge: 0 });
      return res;
    }
    if (["signup", "signin", "google"].includes(action)) {
      if (await limited("ip:" + ip, 40)) return fail("Please try again in 10 minutes.", 429);
      let member: string | undefined;
      let privileged = false;
      if (action === "google") {
        const data = await googleProof(body.credential);
        if (!data || typeof data.email !== "string" || !data.sub) return fail("Google sign-in failed.", 401);
        privileged =
          authoritative(data) &&
          data.email.toLowerCase() === process.env.ADMIN_GOOGLE_EMAIL?.trim().toLowerCase();
        member = (
          await sql<{ id: string }>(
            "insert into skillbridge.members(identity,email) values($1,$2) on conflict(identity) do update set email=excluded.email returning id",
            ["google:" + data.sub, data.email],
          )
        )?.id;
      } else {
        const email = String(body.email ?? "")
          .trim()
          .toLowerCase();
        const password = body.password;
        if (
          email.length > 254 ||
          !/^\S+@[^@\s]+\.[^@\s]+$/.test(email) ||
          typeof password !== "string" ||
          password.length < 12 ||
          password.length > 128
        )
          return fail("Use an email and a password of 12–128 characters.");
        if (await limited("email:" + email, 12)) return fail("Please try again in 10 minutes.", 429);
        const identity = "email:" + email;
        if (action === "signup") {
          const salt = random();
          const value = salt + ":" + (await hash(password, salt)).toString("hex");
          member = (
            await sql<{ id: string }>(
              "insert into skillbridge.members(identity,email,password_hash) values($1,$2,$3) on conflict do nothing returning id",
              [identity, email, value],
            )
          )?.id;
          if (!member) return fail("Could not register. Try signing in.", 409);
        } else {
          const match = await sql<{ id: string; password_hash: string }>(
            "select id,password_hash from skillbridge.members where identity=$1",
            [identity],
          );
          const [salt, key] = match?.password_hash.split(":") ?? [random(), ""];
          const result = await hash(password, salt);
          if (!match || !timingSafeEqual(result, Buffer.from(key, "hex")))
            return fail("Email or password incorrect.", 401);
          member = match.id;
        }
      }
      if (!member) return fail("Could not sign in.", 401);
      const secret = random();
      await sql(
        "with clean as (delete from skillbridge.sessions where expires<now() or digest=$3) insert into skillbridge.sessions(digest,member,privileged) values($1,$2,$4::boolean)",
        [digest(secret), member, token(req), String(privileged)],
      );
      const res = json({ ok: true });
      res.cookies.set(cookie, secret, { ...flags, maxAge: 14 * 86400 });
      return res;
    }
    const user = await session(req);
    if (!user || user.id !== body.id) return fail("Session changed. Reload and sign in again.", 401);
    if (action === "admin") {
      if (!user.admin) return fail("Administrator access required.", 403);
      if (
        body.operation === "resolve" &&
        typeof body.resolved === "boolean" &&
        typeof body.feedbackId === "string"
      ) {
        await sql("update skillbridge.feedback set resolved=$1::boolean where id=$2", [
          String(body.resolved),
          body.feedbackId,
        ]);
      }
      if (body.operation === "revoke" && typeof body.memberId === "string" && user.id !== body.memberId) {
        await sql("delete from skillbridge.sessions where member=$1", [body.memberId]);
      }
      const result = await sql<{ summary: string }>(
        `select json_build_object(
      'members',(select count(*) from skillbridge.members),
      'published',(select count(*) from skillbridge.members where public_id is not null),
      'active',(select count(distinct member) from skillbridge.sessions where expires>now()),
      'inbox',(select count(*) from skillbridge.feedback where not resolved),
      'feedback',(select coalesce(json_agg(f),'[]') from (select id,category,message,created_at,resolved from skillbridge.feedback order by resolved asc,created_at desc limit 100) f),
      'people',(select coalesce(json_agg(m),'[]') from (select id,email,created_at,split_part(identity,':',1) as provider,exists(select 1 from skillbridge.sessions where member=id and expires>now()) as active from skillbridge.members where strpos(lower(email),lower($1))>0 order by created_at desc limit 50) m)
      ) as summary`,
        [String(body.search ?? "").slice(0, 254)],
      );
      return json(JSON.parse(result!.summary));
    }
    const params = [user.id, body.revision];
    if (action === "save" && valid(body.workspace)) {
      const row = await sql<{ revision: string }>(
        "update skillbridge.members set workspace=$3::jsonb,revision=revision+1 where id=$1 and revision=$2 returning revision",
        [...params, JSON.stringify(body.workspace)],
      );
      return row
        ? json({ revision: Number(row.revision) })
        : fail("A newer version exists. Reload to use that version.", 409);
    }
    if (action === "publish" || action === "unpublish") {
      const snapshot = Object.fromEntries(
        Object.entries(user.workspace).filter(([k]) => Object.hasOwn(profile, k)),
      );
      if (action === "publish" && !snapshot["portfolio.name"]?.toString().trim())
        return fail("Enter a name before publishing.");
      const row = await sql<{ public_id: string | null }>(
        action === "publish"
          ? "update skillbridge.members set published=$3::jsonb,public_id=coalesce(public_id,gen_random_uuid()) where id=$1 and revision=$2 returning public_id"
          : "update skillbridge.members set published=null,public_id=null where id=$1 and revision=$2 returning public_id",
        action === "publish" ? [...params, JSON.stringify(snapshot)] : params,
      );
      return row ? json(row) : fail("Reload before publishing changes.", 409);
    }
    if (action === "delete") {
      const row = await sql(
        "delete from skillbridge.members where id=$1 and revision=$2 returning id",
        params,
      );
      if (!row) return fail("Account changed. Reload before deletion.", 409);
      const res = json({ ok: true });
      res.cookies.set(cookie, "", { ...flags, maxAge: 0 });
      return res;
    }
    return fail("Invalid account request.");
  } catch {
    return fail("Account service unavailable. Please try again.", 503);
  }
}
