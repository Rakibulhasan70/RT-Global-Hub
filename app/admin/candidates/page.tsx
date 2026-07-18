import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/supabase/is-admin";
import { createClient } from "@/lib/supabase/server";

export default async function AllCandidatesPage() {
  const admin = await requireAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  const supabase = await createClient();
  const { data: candidates } = await supabase
    .from("candidates")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">
        Admin
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">
        All Candidates
      </h1>

      <div className="mt-10 divide-y divide-neutral-200 border-t border-neutral-200">
        {candidates?.length === 0 && (
          <p className="py-10 text-neutral-500">No candidates yet.</p>
        )}

        {candidates?.map((c) => (
          <Link
            key={c.id}
            href={`/admin/candidates/${c.id}`}
            className="flex items-center justify-between py-6 transition hover:bg-neutral-50"
          >
            <div>
              <h2 className="text-lg font-semibold">
                {c.first_name || c.last_name
                  ? `${c.first_name ?? ""} ${c.last_name ?? ""}`.trim()
                  : "Unnamed candidate"}
              </h2>
              <p className="mt-1 text-sm text-neutral-600">
                {c.phone || c.mobile || "No phone on file"}
              </p>
            </div>
            <span className="text-sm text-neutral-500">
              {c.resume_url ? "Resume on file" : "No resume yet"}
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}