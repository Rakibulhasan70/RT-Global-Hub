import Link from "next/link";

export default function ContactPage() {
  return (
    <main>
      <section className="border-b border-neutral-200">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">
            Contact
          </p>

          <h1 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight md:text-5xl">
            Let&apos;s talk.
          </h1>

          <p className="mt-6 max-w-xl text-neutral-600">
            Have a question, or not sure where to start? Reach out directly, or
            use our{" "}
            <Link
              href="/clients/request-staff"
              className="underline underline-offset-4 hover:text-amber-700"
            >
              staffing request form
            </Link>{" "}
            if you&apos;re a business looking to fill a role.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-16 md:grid-cols-2">
          <div>
            <h2 className="text-lg font-semibold">Get in touch</h2>

            <div className="mt-6 space-y-6 text-neutral-700">
              <div>
                <p className="text-sm font-medium text-neutral-500">Phone</p>
                <a
                  href="tel:4453064081"
                  className="mt-1 block text-lg hover:text-amber-700"
                >
                  (445) 306-4081
                </a>
              </div>

              <div>
                <p className="text-sm font-medium text-neutral-500">Email</p>
                <a
                  href="mailto:shahadatbijoy6@gmail.com"
                  className="mt-1 block text-lg hover:text-amber-700"
                >
                  shahadatbijoy6@gmail.com
                </a>
              </div>

              <div>
                <p className="text-sm font-medium text-neutral-500">
                  Address
                </p>
                <p className="mt-1 text-lg">
                  32 W 3rd St, Apt 2A
                  <br />
                  Lansdale, PA 19446
                </p>
              </div>

              <div>
                <p className="text-sm font-medium text-neutral-500">Hours</p>
                <p className="mt-1 text-lg">
                  Mon - Fri, 9:00 AM - 6:00 PM EST
                </p>
              </div>
            </div>
          </div>

          <form className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-neutral-700">
                Name
              </label>
              <input
                type="text"
                required
                placeholder="Your name"
                className="mt-2 w-full border border-neutral-300 px-4 py-3 text-sm focus:border-neutral-950 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700">
                Email
              </label>
              <input
                type="email"
                required
                placeholder="you@example.com"
                className="mt-2 w-full border border-neutral-300 px-4 py-3 text-sm focus:border-neutral-950 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700">
                Message
              </label>
              <textarea
                rows={5}
                required
                placeholder="How can we help?"
                className="mt-2 w-full border border-neutral-300 px-4 py-3 text-sm focus:border-neutral-950 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="border border-neutral-950 bg-neutral-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-800"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}