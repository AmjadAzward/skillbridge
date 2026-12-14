import { notFound } from "next/navigation";
import { sql } from "@/lib/database";
import { profile, type Snapshot } from "@/lib/workspace";
export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false, follow: false } };
export default async function PublicPortfolio({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(id)) notFound();
  const data = await sql<{ published: string }>(
    "select published from skillbridge.members where public_id=$1 and published is not null",
    [id],
  );
  if (!data) notFound();
  const info: Snapshot = JSON.parse(data.published);
  return (
    <article className="panel max-w-3xl mx-auto space-y-6 whitespace-pre-wrap">
      <p className="eyebrow">Public portfolio</p>
      <h1 className="heading">{info["portfolio.name"]}</h1>
      {Object.entries(profile)
        .slice(1)
        .map(([key, title]) => {
          const value = info[key as keyof Snapshot];
          return value?.trim() ? (
            <section className="border-t pt-4" key={key}>
              <h2 className="text-lg font-bold mb-2">{title}</h2>
              {value.split(/(https?:\/\/[^\s]+)/g).map((part, i) =>
                /^https?:\/\//.test(part) ? (
                  <a key={i} className="text-primary underline" rel="nofollow noreferrer ugc" href={part}>
                    {part}
                  </a>
                ) : (
                  part
                ),
              )}
            </section>
          ) : null;
        })}
      <p className="hint">Information supplied by the portfolio owner.</p>
    </article>
  );
}
