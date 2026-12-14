import { detect } from "@/lib/career";
import { NextResponse } from "next/server";
type Listing = {
  url: string;
  company_name: string;
  title: string;
  publication_date: string;
  candidate_required_location: string;
  tags: string[];
  description: string;
};
export const revalidate = 25200;
export async function GET() {
  try {
    const response = await fetch("https://remotive.com/api/remote-jobs", {
      next: { revalidate: 25200 },
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) throw Error();
    const feed: { jobs: Listing[] } = await response.json();
    const jobs = feed.jobs
      .filter((j) => /^https:\/\/(www\.)?remotive\.com\//.test(j.url))
      .slice(0, 150)
      .map((j) => ({
        title: j.title,
        company: j.company_name,
        url: j.url,
        location: j.candidate_required_location,
        date: j.publication_date.slice(0, 10),
        skills: detect([j.title, ...(j.tags ?? []), j.description.replace(/<[^>]*>/g, " ")].join(" ")),
      }));
    return NextResponse.json(
      { jobs },
      { headers: { "Cache-Control": "public,s-maxage=25200,stale-while-revalidate=3600" } },
    );
  } catch {
    return NextResponse.json({ error: "Listings are temporarily unavailable." }, { status: 503 });
  }
}
