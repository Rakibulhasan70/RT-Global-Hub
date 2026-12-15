"use client";

import { useState } from "react";
import { company } from "@/lib/site";

const inputClass =
  "mt-2 w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-base focus:border-neutral-950 focus:outline-none focus:ring-2 focus:ring-orange-200";

// No message table exists yet, so the form opens the visitor's email app with the message filled in.
export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [opened, setOpened] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Website message from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
    setOpened(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-neutral-200 bg-white p-6 md:p-8">
      <h2 className="font-heading text-xl font-semibold">Send a message</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-[15px] font-medium text-neutral-800">
            Name <span className="text-orange-700">*</span>
          </label>
          <input id="contact-name" type="text" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-[15px] font-medium text-neutral-800">
            Email <span className="text-orange-700">*</span>
          </label>
          <input id="contact-email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
        </div>
      </div>
      <div>
        <label htmlFor="contact-message" className="block text-[15px] font-medium text-neutral-800">
          Message <span className="text-orange-700">*</span>
        </label>
        <textarea id="contact-message" rows={6} required placeholder="How can we help?" value={message} onChange={(e) => setMessage(e.target.value)} className={inputClass} />
      </div>
      <button type="submit" className="inline-flex min-h-12 items-center rounded-lg bg-orange-700 px-6 text-[15px] font-semibold text-white transition hover:bg-orange-800">
        Send Message
      </button>
      {opened && (
        <p className="text-sm text-neutral-600" role="status">
          Your email app should open with your message ready to send. If it doesn&apos;t, email us at {company.email}.
        </p>
      )}
    </form>
  );
}
