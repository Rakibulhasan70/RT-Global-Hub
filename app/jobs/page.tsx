import { createClient } from "@/lib/supabase/server";
import { ApplyButton } from "@/components/apply-button";
import Link from "next/link";

export default async function JobsPage() {
  const supabase = await createClient();
  const { data: jobs, error } = await supabase
    .from("jobs")
    .select("*")
    .eq("status", "open")
    .order("created_at", { ascending: false });

  return (
    <main className="mx-auto max-w-6xl px-6 py-20">
      <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">
        Careers
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
        Open Positions
      </h1>
      <p className="mt-4 max-w-xl text-neutral-600">
        Browse current openings and apply directly. Create a profile once,
        apply to any role.
      </p>

      <div className="mt-14 divide-y divide-neutral-200 border-t border-neutral-200">
        {error && (
          <p className="py-6 text-red-600">
            Something went wrong loading jobs: {error.message}
          </p>
        )}

        {!error && jobs?.length === 0 && (
          <p className="py-10 text-neutral-500">
            No open positions right now, check back soon.
          </p>
        )}

        {jobs?.map((job) => (
          <div
            key={job.id}
            className="flex flex-col justify-between gap-4 py-8 md:flex-row md:items-center md:px-4"
          >
            <Link href={`/jobs/${job.slug}`} className="flex-1 hover:bg-neutral-50">
              <h2 className="text-xl font-semibold">{job.title}</h2>
              <p className="mt-1 text-sm text-neutral-600">
                {job.location} - {job.employment_type}
              </p>
            </Link>
          <div className="flex items-center gap-3">
              <Link
                href={`/jobs/${job.slug}`}
                className="px-4 py-2.5 text-sm font-medium text-neutral-600 transition hover:text-neutral-950"
              >
                View details
              </Link>
              <ApplyButton jobId={job.id} jobSlug={job.slug} />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}