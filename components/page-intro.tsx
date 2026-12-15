import Link from "next/link";

export function PageIntro({
  crumbs,
  title,
  children,
}: {
  crumbs: { href?: string; label: string }[];
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="border-b border-neutral-200 bg-neutral-50">
      <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <p className="text-sm text-neutral-500">
          {crumbs.map((c, i) => (
            <span key={c.label}>
              {i > 0 && " / "}
              {c.href ? (
                <Link href={c.href} className="hover:text-neutral-950">
                  {c.label}
                </Link>
              ) : (
                c.label
              )}
            </span>
          ))}
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight md:text-5xl">{title}</h1>
        {children && <div className="mt-5 max-w-2xl text-lg text-neutral-600">{children}</div>}
      </div>
    </section>
  );
}
