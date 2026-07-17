import Link from "next/link";

const services = [
  {
    name: "Office Staffing",
    desc: "Reliable administrative and office personnel placed fast, whether you need short-term coverage or a long-term hire.",
  },
  {
    name: "Virtual Assistants",
    desc: "Remote support for scheduling, data entry, customer communication, and day-to-day admin work.",
  },
  {
    name: "Warehouse Labor",
    desc: "Trained warehouse and fulfillment staff available for single shifts or ongoing operations.",
  },
  {
    name: "Cleaning & Maintenance",
    desc: "Corporate and office cleaning, plus general maintenance and repair support for your facility.",
  },
  {
    name: "General Labor",
    desc: "Dependable general labor teams for projects that need people who show up and get it done.",
  },
  {
    name: "Administrative Support",
    desc: "Skilled administrative staff to keep your operations organized and running smoothly.",
  },
  {
    name: "Logistics Support",
    desc: "Workforce solutions built for logistics operations, from receiving to last-mile support.",
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="border-b border-neutral-200">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">
            Staffing & Business Support
          </p>
          <h1 className="mt-4 max-w-3xl text-5xl font-bold leading-tight tracking-tight md:text-6xl">
            The workforce behind your business, ready when you need it.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-neutral-600">
            RT Global Hub supplies office staff, virtual assistants,
            warehouse labor, cleaning crews, and logistics support — so your
            business runs without gaps.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/clients/request-staff"
              className="border border-neutral-950 bg-neutral-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-800"
            >
              Request Staff
            </Link>
            <Link
              href="/jobs"
              className="border border-neutral-950 px-6 py-3 text-sm font-medium transition hover:bg-neutral-950 hover:text-white"
            >
              Find a Job
            </Link>
          </div>
        </div>
      </section>

      {/* Dual audience split */}
      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="mx-auto grid max-w-6xl gap-px bg-neutral-200 md:grid-cols-2">
          <div className="bg-neutral-50 p-10 md:p-14">
            <p className="text-sm font-semibold uppercase tracking-widest text-neutral-500">
              For Businesses
            </p>
            <h2 className="mt-3 text-2xl font-bold">Need to fill a role?</h2>
            <p className="mt-3 text-neutral-600">
              Tell us what your team needs — we'll match you with vetted
              workers ready to start.
            </p>
            <Link
              href="/clients/request-staff"
              className="mt-6 inline-block text-sm font-medium text-neutral-950 underline underline-offset-4 hover:text-amber-700"
            >
              Request staff →
            </Link>
          </div>
          <div className="bg-neutral-50 p-10 md:p-14">
            <p className="text-sm font-semibold uppercase tracking-widest text-neutral-500">
              For Job Seekers
            </p>
            <h2 className="mt-3 text-2xl font-bold">Looking for work?</h2>
            <p className="mt-3 text-neutral-600">
              Browse open positions and apply directly — create a profile
              once, apply to any role.
            </p>
            <Link
              href="/jobs"
              className="mt-6 inline-block text-sm font-medium text-neutral-950 underline underline-offset-4 hover:text-amber-700"
            >
              View open positions →
            </Link>
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">
          What We Do
        </p>
        <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-tight md:text-4xl">
          Workforce and support services built around your operation.
        </h2>
        <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-3">
          {services.map((service) => (
            <div key={service.name}>
              <h3 className="text-lg font-semibold">{service.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA strip */}
      <section className="border-t border-neutral-200 bg-neutral-950 text-white">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center">
          <h2 className="text-3xl font-bold tracking-tight">
            Let's talk about your staffing needs.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-neutral-400">
            Whether it's one role or an entire team, RT Global Hub is ready
            to help.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block border border-white px-6 py-3 text-sm font-medium transition hover:bg-white hover:text-neutral-950"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </main>
  );
}