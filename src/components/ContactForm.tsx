"use client";

import { FormEvent, useState } from "react";
import { siteConfig } from "@/data/portfolio";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 text-left">
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium text-text">
          Name
        </label>
        <input
          id="name"
          type="text"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="w-full rounded-xl border border-border bg-surface-elevated px-4 py-3 text-sm text-text outline-none transition-colors placeholder:text-text-muted focus:border-accent"
          placeholder="Your name"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-text">
          Email
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="w-full rounded-xl border border-border bg-surface-elevated px-4 py-3 text-sm text-text outline-none transition-colors placeholder:text-text-muted focus:border-accent"
          placeholder="you@email.com"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-text">
          Message
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className="w-full resize-y rounded-xl border border-border bg-surface-elevated px-4 py-3 text-sm text-text outline-none transition-colors placeholder:text-text-muted focus:border-accent"
          placeholder="Write your message..."
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-accent px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover sm:w-auto"
      >
        Send Message
      </button>

      {submitted && (
        <p className="text-sm text-accent">
          Your email app should open with your message ready to send.
        </p>
      )}
    </form>
  );
}
