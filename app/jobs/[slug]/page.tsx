import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { ApplyButton } from "@/components/apply-button";
import { categoryLabel } from "@/lib/site";

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: job } = await supabase
    .from("jobs")
    .select("*")
    .eq("slug", slug)
    .eq("status", "open")
    .single();

  if (!job) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-20">
      <Link
        href="/jobs"
        className="text-sm font-medium text-neutral-500 hover:text-neutral-950"
      >
        &larr; Back to all positions
      </Link>

      <div className="mt-8 border-b border-neutral-200 pb-8">
        <p className="text-[15px] font-semibold capitalize text-orange-700">
          {job.service_category ? categoryLabel(job.service_category) : null}
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight">
          {job.title}
        </h1>
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-neutral-600">
          <span>{job.location}</span>
          <span>{job.employment_type}</span>
          {job.pay_range && <span className="font-semibold text-neutral-950">{job.pay_range}</span>}
        </p>
      </div>

      <div className="mt-10 grid gap-10 md:grid-cols-3">
        <div className="md:col-span-2">
          {job.description && (
            <div className="mb-10">
              <h2 className="text-lg font-semibold">About the role</h2>
              <p className="mt-3 whitespace-pre-line leading-relaxed text-neutral-700">
                {job.description}
              </p>
            </div>
          )}

          {job.requirements && (
            <div>
              <h2 className="text-lg font-semibold">Requirements</h2>
              <p className="mt-3 whitespace-pre-line leading-relaxed text-neutral-700">
                {job.requirements}
              </p>
            </div>
          )}
        </div>

        <div>
          <div className="rounded-2xl border border-neutral-200 p-6">
            <p className="font-heading text-xl font-semibold text-neutral-950">
              Ready to apply?
            </p>
            <p className="mt-2 text-sm text-neutral-600">
              Create a profile once, then apply directly to this role.
            </p>
            <div className="mt-5">
              <ApplyButton jobId={job.id} jobSlug={job.slug} />
            </div>
          </div>
          <p className="mt-4 text-sm text-neutral-500">
            RT Global Hub LLC is an equal opportunity employer. See our{" "}
            <Link href="/eeo" className="underline underline-offset-4">EEO statement</Link>.
          </p>
        </div>
      </div>
    </main>
  );
}