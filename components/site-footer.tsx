export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-950 text-neutral-400">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <p className="text-lg font-bold text-white">RT GLOBAL HUB</p>
            <p className="mt-3 text-sm leading-relaxed">
              Staffing, workforce supply, and business support services for
              growing companies.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href="/about" className="hover:text-white">About</a></li>
              <li><a href="/services" className="hover:text-white">Services</a></li>
              <li><a href="/jobs" className="hover:text-white">Open Positions</a></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>32 W 3rd St, Apt 2A</li>
              <li>Lansdale, PA 19446</li>
              <li>
                <a href="tel:4453064081" className="hover:text-white">
                  (445) 306-4081
                </a>
              </li>
           <li>
  <a href="mailto:shahadatbijoy6@gmail.com" className="hover:text-white">
    shahadatbijoy6@gmail.com
  </a>
</li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-white">
              Hours
            </p>
            <p className="mt-3 text-sm">Mon – Fri, 9:00 AM – 6:00 PM EST</p>
          </div>
        </div>
        <div className="mt-12 border-t border-neutral-800 pt-6 text-xs">
          © {new Date().getFullYear()} RT Global Hub LLC. All rights reserved.
        </div>
      </div>
    </footer>
  );
}