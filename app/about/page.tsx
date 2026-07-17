import Link from "next/link";

const stats = [
  { label: "Service lines", value: "8" },
  { label: "Based in", value: "Lansdale, PA" },
  { label: "Response time", value: "Same-day" },
];

const values = [
  {
    name: "Responsive",
    desc: "When a business needs staff or a job seeker needs work, timing matters. We move quickly on both sides.",
  },
  {
    name: "Straightforward",
    desc: "No confusing contracts or vague promises. You know what you're getting and what it costs.",
  },
  {
    name: "Hands-on",
    desc: "We're a small, focused team — every client and every candidate gets direct attention, not a call center.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <section className="border-b border-neutral-200">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">
            About Us
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight md:text-5xl">
            A staffing partner built to move at your speed.
          </h1>
          <p className="mt-6 max-w-xl text-neutral-600">
            RT Global Hub LLC provides staffing, workforce supply, and
            business support services — including office staff, virtual
            assistants, warehouse labor, cleaning, maintenance, general
            labor, administrative support, and logistics support. We act as
            a service provider and intermediary, connecting businesses with
            the people who keep them running.
          </p>
        </div>
      </section>

      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-16 md:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-bold tracking-tight">{stat.value}</p>
              <p className="mt-1 text-sm text-neutral-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">
          What We Believe
        </p>
        <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-tight md:text-4xl">
          How we work with clients and candidates.
        </h2>
        <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-3">
          {values.map((value) => (
            <div key={value.name}>
              <h3 className="text-lg font-semibold">{value.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                {value.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-neutral-200 bg-neutral-950 text-white">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center">
          <h2 className="text-3xl font-bold tracking-tight">
            Ready to work with RT Global Hub?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-neutral-400">
            Whether you're hiring or looking for work, we're ready to help.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/clients/request-staff"
              className="border border-white px-6 py-3 text-sm font-medium transition hover:bg-white hover:text-neutral-950"
            >
              Request Staff
            </Link>
            <Link
              href="/jobs"
              className="border border-white px-6 py-3 text-sm font-medium transition hover:bg-white hover:text-neutral-950"
            >
              Find a Job
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}