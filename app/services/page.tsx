import Link from "next/link";

const services = [
  {
    name: "Office Staffing",
    desc: "We place reliable administrative and office personnel for short-term coverage, seasonal demand, or long-term roles — so your front office never misses a beat.",
  },
  {
    name: "Virtual Assistants",
    desc: "Remote support for scheduling, data entry, customer communication, inbox management, and day-to-day admin tasks, without adding to your in-house headcount.",
  },
  {
    name: "Warehouse Labor",
    desc: "Trained warehouse and fulfillment staff available for single shifts, seasonal surges, or ongoing operations — picking, packing, receiving, and inventory support.",
  },
  {
    name: "Corporate & Office Cleaning",
    desc: "Scheduled or on-demand cleaning services for offices and commercial spaces, keeping your workplace presentable and sanitary.",
  },
  {
    name: "Maintenance & Repair Support",
    desc: "General facility maintenance and repair support to keep your building and equipment running without disruption.",
  },
  {
    name: "General Labor",
    desc: "Dependable general labor teams for projects, events, or operations that need people who show up ready to work.",
  },
  {
    name: "Administrative Support",
    desc: "Skilled administrative staff to manage records, correspondence, and daily operations — keeping your business organized.",
  },
  {
    name: "Logistics Support",
    desc: "Workforce solutions built around logistics operations, from receiving and staging to last-mile support.",
  },
];

export default function ServicesPage() {
  return (
    <main>
      <section className="border-b border-neutral-200">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">
            Our Services
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight md:text-5xl">
            Staffing and business support, built around how you operate.
          </h1>
          <p className="mt-6 max-w-xl text-neutral-600">
            RT Global Hub supplies workers and services to businesses across
            a range of needs — one partner for staffing, cleaning,
            maintenance, and logistics support.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
          {services.map((service, i) => (
            <div key={service.name} className="border-t border-neutral-200 pt-6">
              <span className="text-sm font-medium text-neutral-400">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="mt-2 text-2xl font-bold">{service.name}</h2>
              <p className="mt-3 leading-relaxed text-neutral-600">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-neutral-200 bg-neutral-950 text-white">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center">
          <h2 className="text-3xl font-bold tracking-tight">
            Not sure which service fits your needs?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-neutral-400">
            Tell us what you're trying to solve — we'll recommend the right
            staffing solution.
          </p>
          <Link
            href="/clients/request-staff"
            className="mt-8 inline-block border border-white px-6 py-3 text-sm font-medium transition hover:bg-white hover:text-neutral-950"
          >
            Request Staff
          </Link>
        </div>
      </section>
    </main>
  );
}