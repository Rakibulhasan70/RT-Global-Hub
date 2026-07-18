import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/supabase/is-admin";
import { createClient } from "@/lib/supabase/server";

export default async function CandidateDetailPage({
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

  const { data: candidate } = await supabase
    .from("candidates")
    .select("*")
    .eq("id", id)
    .single();

  const { data: applications } = await supabase
    .from("applications")
    .select("id, status, cover_note, created_at, jobs(id, title)")
    .eq("candidate_id", id)
    .order("created_at", { ascending: false });

  if (!candidate) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-16">
        <p className="text-neutral-600">Candidate not found.</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <Link href="/admin/jobs" className="text-sm font-medium text-neutral-500 hover:text-neutral-950">
        &larr; Back
      </Link>

      <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-amber-700">
        Candidate Profile
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">
        {candidate.first_name} {candidate.last_name}
      </h1>

      <div className="mt-10 grid gap-10 sm:grid-cols-2">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
            Contact Information
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div>
              <dt className="text-neutral-500">Mobile</dt>
              <dd className="font-medium">{candidate.mobile || "-"}</dd>
            </div>
            <div>
              <dt className="text-neutral-500">Phone</dt>
              <dd className="font-medium">{candidate.phone || "-"}</dd>
            </div>
            <div>
              <dt className="text-neutral-500">Address</dt>
              <dd className="font-medium">
                {candidate.address || "-"}
                {candidate.city ? `, ${candidate.city}` : ""}
                {candidate.state ? `, ${candidate.state}` : ""}{" "}
                {candidate.zip_code || ""}
              </dd>
            </div>
            <div>
              <dt className="text-neutral-500">Country</dt>
              <dd className="font-medium">{candidate.country || "-"}</dd>
            </div>
          </dl>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
            Documents
          </h2>
          <div className="mt-4 space-y-3 text-sm">
            {candidate.resume_url ? (
              <a href={candidate.resume_url} target="_blank" rel="noopener noreferrer" className="block border border-neutral-950 px-4 py-2 text-center font-medium transition hover:bg-neutral-950 hover:text-white">
                View Resume / CV
              </a>
            ) : (
              <p className="text-neutral-500">No resume uploaded.</p>
            )}

            {candidate.document_url ? (
              <a href={candidate.document_url} target="_blank" rel="noopener noreferrer" className="block border border-neutral-300 px-4 py-2 text-center font-medium text-neutral-700 transition hover:border-neutral-950">
                View Additional Document
              </a>
            ) : (
              <p className="text-neutral-500">No additional document.</p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-14">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
          Applications
        </h2>
        <div className="mt-4 divide-y divide-neutral-200 border-t border-neutral-200">
          {applications?.map((app: any) => (
            <div key={app.id} className="py-5">
              <div className="flex items-center justify-between">
                <p className="font-semibold">{app.jobs?.title}</p>
                <span className="px-2 py-0.5 text-xs font-medium bg-neutral-100 text-neutral-600">
                  {app.status}
                </span>
              </div>
              <p className="mt-1 text-xs text-neutral-500">
                Applied {new Date(app.created_at).toLocaleDateString()}
              </p>
              {app.cover_note && (
                <p className="mt-2 text-sm text-neutral-700">
                  {app.cover_note}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}