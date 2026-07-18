import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { ApplyButton } from "@/components/apply-button";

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
        <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">
          {job.service_category?.replace(/-/g, " ")}
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight">
          {job.title}
        </h1>
        <p className="mt-3 text-neutral-600">
          {job.location} - {job.employment_type}
          {job.pay_range ? ` - ${job.pay_range}` : ""}
        </p>
      </div>

      <div className="mt-10 grid gap-10 md:grid-cols-3">
        <div className="md:col-span-2">
          {job.description && (
            <div className="mb-10">
              <h2 className="text-lg font-semibold">About the role</h2>
              <p className="mt-3 leading-relaxed text-neutral-700">
                {job.description}
              </p>
            </div>
          )}

          {job.requirements && (
            <div>
              <h2 className="text-lg font-semibold">Requirements</h2>
              <p className="mt-3 leading-relaxed text-neutral-700">
                {job.requirements}
              </p>
            </div>
          )}
        </div>

        <div>
          <div className="border border-neutral-200 p-6">
            <p className="text-sm font-medium text-neutral-500">
              Ready to apply?
            </p>
            <p className="mt-2 text-sm text-neutral-600">
              Create a profile once, then apply directly to this role.
            </p>
            <div className="mt-5">
              <ApplyButton jobId={job.id} jobSlug={job.slug} />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}