"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Copy } from "lucide-react";

const email = "lathiyankartik@gmail.com";

export function CopyEmail() {
  const [status, setStatus] = useState("");
  return (
    <>
      <button
        type="button"
        className="copyEmail"
        aria-label={`Copy ${email}`}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(email);
            setStatus("Email copied");
            setTimeout(() => setStatus(""), 2500);
          } catch {
            setStatus("Select and copy the address manually.");
          }
        }}
      >
        {email} <Copy size={16} />
      </button>
      <small role="status">{status}</small>
    </>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState("");
  const busy = status === "Sending…";
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    if (Object.values(fields).some((value) => !String(value).trim())) {
      setStatus("Please complete all three fields.");
      return;
    }
    setStatus("Sending…");
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ ...fields, _subject: "Portfolio inquiry" }),
      });
      if (!response.ok || String((await response.json()).success) !== "true")
        throw new Error();
      form.reset();
      setStatus("Message sent. Thank you!");
    } catch {
      setStatus("Couldn’t send your message. Please email me directly.");
    }
  }
  return (
    <form onSubmit={submit}>
      <label>
        Name
        <input required name="name" autoComplete="name" />
      </label>
      <label>
        Email
        <input required name="email" type="email" autoComplete="email" />
      </label>
      <label>
        Message
        <textarea required name="message" rows={4} />
      </label>
      <button disabled={busy} className="action primary">
        Send Message <ArrowUpRight size={17} />
      </button>
      <small role="status">{status}</small>
    </form>
  );
}
