import { NextRequest, NextResponse } from "next/server";
import { randomBytes, createHash, timingSafeEqual, scrypt } from "node:crypto";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { sql } from "@/lib/database";
import { profile, valid } from "@/lib/workspace";

const google = createRemoteJWKSet(new URL("https://www.googleapis.com/oauth2/v3/certs"));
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
    workspace: string;
    revision: string;
    public_id: string | null;
  }>(
    "select m.id,m.email,m.workspace,m.revision,m.public_id from skillbridge.members m join skillbridge.sessions s on s.member=m.id where s.digest=$1 and s.expires>now()",
    [token(req)],
  );
  return row ? { ...row, workspace: JSON.parse(row.workspace), revision: Number(row.revision) } : null;
}
export async function GET(req: NextRequest) {
  try {
    return json({ account: await session(req), enabled: Boolean(process.env.DATABASE_URL) });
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
      const ip = req.headers.get("x-vercel-forwarded-for") ?? req.headers.get("x-real-ip") ?? "local";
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
      const ip = req.headers.get("x-vercel-forwarded-for") ?? req.headers.get("x-real-ip") ?? "local";
      if (await limited("ip:" + ip, 40)) return fail("Please try again in 10 minutes.", 429);
      let member: string | undefined;
      if (action === "google") {
        const audience = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
        if (!audience) return fail("Google sign-in has not been configured.", 503);
        const verified = await jwtVerify(body.credential, google, {
          issuer: ["accounts.google.com", "https://accounts.google.com"],
          audience,
          algorithms: ["RS256"],
        }).catch(() => null);
        const data = verified?.payload;
        if (!data?.sub || data.email_verified !== true || typeof data.email !== "string")
          return fail("Google sign-in failed.", 401);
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
        "with clean as (delete from skillbridge.sessions where expires<now() or digest=$3) insert into skillbridge.sessions(digest,member) values($1,$2)",
        [digest(secret), member, token(req)],
      );
      const res = json({ ok: true });
      res.cookies.set(cookie, secret, { ...flags, maxAge: 14 * 86400 });
      return res;
    }
    const user = await session(req);
    if (!user || user.id !== body.id) return fail("Session changed. Reload and sign in again.", 401);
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
