import { PageIntro } from "@/components/page-intro";

export function LegalPage({
  title,
  sections,
  intro,
}: {
  title: string;
  intro?: string;
  sections: { heading?: string; body: string }[];
}) {
  return (
    <main>
      <PageIntro crumbs={[{ href: "/", label: "Home" }, { label: title }]} title={title} />
      <section className="mx-auto max-w-3xl px-6 py-14 leading-relaxed text-neutral-700">
        {intro && <p>{intro}</p>}
        {sections.map((s, i) => (
          <div key={i} className="mt-8">
            {s.heading && <h2 className="text-2xl font-semibold text-neutral-950">{s.heading}</h2>}
            <p className="mt-3">{s.body}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
