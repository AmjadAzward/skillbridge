// Run once against a new Neon database. Private tables are outside the Data API's public schema.
const statements = [
  "create schema if not exists skillbridge",
  `create table if not exists skillbridge.members (
 id uuid primary key default gen_random_uuid(), email text not null,
 identity text unique not null, password_hash text,
 workspace jsonb not null default '{}', revision integer not null default 0,
 public_id uuid unique, published jsonb, created_at timestamptz not null default now()
 )`,
  `create table if not exists skillbridge.sessions (
 digest text primary key, member uuid references skillbridge.members(id) on delete cascade,
 expires timestamptz not null default now()+interval '14 days'
 )`,
  "create table if not exists skillbridge.limits (key text primary key, attempts int not null, expires timestamptz not null)",
  "create table if not exists skillbridge.feedback (id uuid primary key default gen_random_uuid(), category text not null, message text not null, created_at timestamptz not null default now())",
  "alter table skillbridge.sessions add column if not exists privileged boolean not null default false",
  "alter table skillbridge.members add column if not exists verified_at timestamptz",
  "alter table skillbridge.feedback add column if not exists resolved boolean not null default false",
  "create table if not exists skillbridge.email_tokens (digest text primary key,member uuid references skillbridge.members(id) on delete cascade,purpose text not null,expires timestamptz not null,unique(member,purpose))",
  "create table if not exists skillbridge.used_proofs (digest text primary key,expires timestamptz not null)",
  "revoke all on schema skillbridge from public",
  "revoke all on all tables in schema skillbridge from public",
];
const db = process.env.DATABASE_URL;
if (!db) throw Error("Set DATABASE_URL for Neon before running the migration.");
for (const query of statements) {
  const res = await fetch("https://" + new URL(db).hostname + "/sql", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Neon-Connection-String": db },
    body: JSON.stringify({ query, params: [] }),
  });
  if (!res.ok) throw Error("Migration failed with status " + res.status);
}
console.log("SkillBridge tables ready");
