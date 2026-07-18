import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/supabase/is-admin";
import { createClient } from "@/lib/supabase/server";

export default async function JobCandidatesPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const admin = await requireAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  const { id } = await params;
  const supabase = await createClient();

  const { data: job } = await supabase
    .from("jobs")
    .select("id, title")
    .eq("id", id)
    .single();

  const { data: applications } = await supabase
    .from("applications")
    .select(
      "id, status, created_at, cover_note, candidates(id, first_name, last_name, email:id)"
    )
    .eq("job_id", id)
    .order("created_at", { ascending: false });

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <Link
        href="/admin/jobs"
        className="text-sm font-medium text-neutral-500 hover:text-neutral-950"
      >
        &larr; Back to jobs
      </Link>

      <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-amber-700">
        Candidates
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">
        {job?.title ?? "Job"}
      </h1>

      <div className="mt-10 divide-y divide-neutral-200 border-t border-neutral-200">
        {applications?.length === 0 && (
          <p className="py-10 text-neutral-500">
            No applications yet for this job.
          </p>
        )}

        {applications?.map((app: any) => (
          <Link
            key={app.id}
            href={`/admin/candidates/${app.candidates?.id}`}
            className="flex items-center justify-between py-6 transition hover:bg-neutral-50"
          >
            <div>
              <h2 className="text-lg font-semibold">
                {app.candidates?.first_name} {app.candidates?.last_name}
              </h2>
              <p className="mt-1 text-sm text-neutral-600">
                Applied {new Date(app.created_at).toLocaleDateString()}
              </p>
            </div>
            <span className="px-2 py-0.5 text-xs font-medium bg-neutral-100 text-neutral-600">
              {app.status}
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}