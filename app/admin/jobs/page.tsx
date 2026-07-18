import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/supabase/is-admin";
import { createClient } from "@/lib/supabase/server";

export default async function AdminJobsPage() {
  const admin = await requireAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  const supabase = await createClient();
  const { data: jobs } = await supabase
    .from("jobs")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">
            Admin
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight">
            Job Postings
          </h1>
        </div>
        <Link
          href="/admin/jobs/new"
          className="border border-neutral-950 bg-neutral-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-neutral-800"
        >
          + New Job
        </Link>
      </div>

      <div className="mt-10 divide-y divide-neutral-200 border-t border-neutral-200">
        {jobs?.length === 0 && (
          <p className="py-10 text-neutral-500">
            No job postings yet. Create your first one.
          </p>
        )}

        {jobs?.map((job) => (
          <div
            key={job.id}
            className="flex items-center justify-between py-6"
          >
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-lg font-semibold">{job.title}</h2>
                <span
                  className={`px-2 py-0.5 text-xs font-medium ${
                    job.status === "open"
                      ? "bg-green-100 text-green-800"
                      : "bg-neutral-100 text-neutral-600"
                  }`}
                >
                  {job.status}
                </span>
              </div>
              <p className="mt-1 text-sm text-neutral-600">
                {job.location} - {job.employment_type}
              </p>
            </div>
            <div className="flex items-center gap-4 text-sm font-medium">
              <Link
                href={`/admin/jobs/${job.id}/candidates`}
                className="text-neutral-700 underline underline-offset-4 hover:text-neutral-950"
              >
                View Candidates
              </Link>
              <Link
                href={`/admin/jobs/${job.id}/edit`}
                className="text-neutral-700 underline underline-offset-4 hover:text-neutral-950"
              >
                Edit
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}