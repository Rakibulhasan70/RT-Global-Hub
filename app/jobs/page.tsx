import { createClient } from "@/lib/supabase/server";
import { ApplyButton } from "@/components/apply-button";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";

export default async function JobsPage() {
  const supabase = await createClient();
  const { data: jobs, error } = await supabase
    .from("jobs")
    .select("*")
    .eq("status", "open")
    .order("created_at", { ascending: false });

  return (
    <main>
      <PageIntro crumbs={[{ href: "/", label: "Home" }, { label: "Open Positions" }]} title="Open positions">
        Browse current openings and apply directly. Create a profile once, apply to any role.
      </PageIntro>

      <div className="mx-auto max-w-6xl space-y-3 px-6 py-14">
        {error && (
          <p className="py-6 text-red-600">
            Something went wrong loading jobs: {error.message}
          </p>
        )}

        {!error && jobs?.length === 0 && (
          <p className="rounded-xl border border-neutral-200 p-6 text-neutral-500">
            No open positions right now, check back soon.
          </p>
        )}

        {jobs?.map((job) => (
          <div
            key={job.id}
            className="flex flex-col justify-between gap-4 rounded-xl border border-neutral-200 p-6 transition hover:border-neutral-950 md:flex-row md:items-center"
          >
            <Link href={`/jobs/${job.slug}`} className="flex-1">
              <h2 className="text-xl font-semibold">{job.title}</h2>
              <p className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[15px] text-neutral-600">
                <span>{job.location}</span>
                <span>{job.employment_type}</span>
                {job.pay_range && <span className="font-semibold text-neutral-950">{job.pay_range}</span>}
              </p>
            </Link>
          <div className="flex items-center gap-3">
              <Link
                href={`/jobs/${job.slug}`}
                className="rounded-lg border border-neutral-300 px-4 py-2.5 text-sm font-semibold transition hover:border-neutral-950"
              >
                View Details
              </Link>
              <ApplyButton jobId={job.id} jobSlug={job.slug} />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}